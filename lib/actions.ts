"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { writeFile } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";

// Helper to save base64 image
async function saveImage(base64Data: string): Promise<string> {
  try {
    // Extract format and data
    const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return base64Data; // Return as is if not a valid base64 image (maybe already a URL)
    }

    const imageBuffer = Buffer.from(matches[2], 'base64');
    const filename = `${uuidv4()}.png`; // Simple png extension for now
    const uploadDir = join(process.cwd(), "public", "uploads");
    const filepath = join(uploadDir, filename);

    await writeFile(filepath, imageBuffer);
    return `/uploads/${filename}`;
  } catch (error) {
    console.error("Error saving image:", error);
    throw new Error("Erreur lors de l'upload de l'image");
  }
}

// --- Invoice Actions ---

const invoiceSchema = z.object({
  title: z.string().min(3, "Le titre doit faire au moins 3 caractères"),
  amount: z.coerce.number().positive("Le montant doit être positif"),
  date: z.string().optional(),
  customerId: z.string().optional(),
});

export async function createInvoice(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session) {
    throw new Error("Non autorisé");
  }

  // Check user tier and limits
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { subscription: true },
  });

  const plan = user?.subscription?.plan || "FREE";

  if (plan === "FREE") {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const invoiceCount = await prisma.invoice.count({
      where: {
        userId: session.user.id,
        createdAt: {
          gte: startOfMonth,
        },
      },
    });

    if (invoiceCount >= 5) {
      throw new Error("LIMIT_REACHED");
    }
  }

  const rawData = {
    title: formData.get("title"),
    amount: formData.get("amount"),
    date: formData.get("date"),
    customerId: formData.get("customerId"),
  };

  const validatedData = invoiceSchema.parse(rawData);

  const invoice = await prisma.invoice.create({
    data: {
      title: validatedData.title,
      amount: validatedData.amount,
      date: validatedData.date ? new Date(validatedData.date) : new Date(),
      status: "DRAFT",
      userId: session.user.id,
      customerId: validatedData.customerId || undefined,
    },
    include: { customer: true },
  });

  // "meme free le facture doit etre renvoye au au email entrer"
  // Log email sending if customer has email
  if (invoice.customer?.email) {
      console.log(`[EMAIL-MOCK] Sending invoice ${invoice.title} to customer: ${invoice.customer.email}`);
  }

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function updateInvoiceStatus(invoiceId: string, status: string) {
  const session = await getServerSession(authOptions);
  if (!session) return { error: "Non autorisé" };

  try {
    const invoice = await prisma.invoice.update({
      where: { id: invoiceId, userId: session.user.id },
      data: { status },
      include: { customer: true, user: true },
    });
    
    revalidatePath("/dashboard");
    
    // Auto-notify on payment
    if (status === "PAID") {
        console.log(`[EMAIL-MOCK] To: ${invoice.user.email}, Subject: Facture ${invoice.title} payée!`);
    }

    return { success: true };
  } catch (error) {
    console.error(error);
    return { error: "Erreur lors de la mise à jour" };
  }
}

export async function getInvoice(id: string) {
  if (!id) return null;
  const session = await getServerSession(authOptions);
  if (!session) return null;

  return await prisma.invoice.findUnique({
    where: { id, userId: session.user.id },
    include: { customer: true },
  });
}

export async function updateInvoice(invoiceId: string, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Non autorisé");

  const rawData = {
    title: formData.get("title"),
    amount: formData.get("amount"),
    date: formData.get("date"),
    customerId: formData.get("customerId"),
  };

  const validatedData = invoiceSchema.parse(rawData);

  // Check if invoice can be updated
  const existingInvoice = await prisma.invoice.findUnique({
    where: { id: invoiceId, userId: session.user.id },
  });

  if (!existingInvoice) throw new Error("Facture non trouvée");
  if (existingInvoice.status === "PAID" || existingInvoice.status === "CANCELLED") {
    throw new Error("Impossible de modifier une facture payée ou annulée");
  }

  await prisma.invoice.update({
    where: { id: invoiceId },
    data: {
      title: validatedData.title,
      amount: validatedData.amount,
      date: validatedData.date ? new Date(validatedData.date) : new Date(),
      customerId: validatedData.customerId || null,
    },
  });

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

// --- Customer Management ---

const customerSchema = z.object({
  name: z.string().min(2, "Le nom est trop court"),
  email: z.string().email("Email invalide"),
  address: z.string().optional(),
});

export async function createCustomer(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) return { errors: { _form: ["Non autorisé"] } };

  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    address: formData.get("address"),
  };

  const result = customerSchema.safeParse(rawData);
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  try {
    // This is the line that was failing: prisma.client -> prisma.customer
    const newCustomer = await prisma.customer.create({
      data: {
        ...result.data,
        userId: session.user.id,
      },
    });
    revalidatePath("/dashboard");
    return { success: true, customer: newCustomer };
  } catch (error) {
    console.error(error);
    return { errors: { _form: ["Erreur lors de la création du client"] } };
  }
}

export async function searchCustomers(query: string) {
  const session = await getServerSession(authOptions);
  if (!session) return [];

  // If query is empty, return recent
  if (!query) {
    return await prisma.customer.findMany({
        where: { userId: session.user.id },
        take: 5,
        orderBy: { createdAt: "desc" },
    });
  }

  return await prisma.customer.findMany({
    where: {
      userId: session.user.id,
      name: { contains: query },
    },
    take: 10,
    orderBy: { createdAt: "desc" },
  });
}

export async function getCustomers() {
  const session = await getServerSession(authOptions);
  if (!session) return [];

  return await prisma.customer.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { invoices: true } } },
  });
}

export async function updateCustomer(customerId: string, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Non autorisé");

  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    address: formData.get("address"),
  };

  const result = customerSchema.safeParse(rawData);
  if (!result.success) {
    throw new Error(Object.values(result.error.flatten().fieldErrors).flat().join(", "));
  }

  await prisma.customer.update({
    where: { id: customerId, userId: session.user.id },
    data: result.data,
  });

  revalidatePath("/dashboard/clients");
  return { success: true };
}

export async function deleteCustomer(customerId: string) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Non autorisé");

  // Check if customer has invoices
  const customer = await prisma.customer.findUnique({
    where: { id: customerId, userId: session.user.id },
    include: { _count: { select: { invoices: true } } },
  });

  if (!customer) throw new Error("Client non trouvé");
  if (customer._count.invoices > 0) {
    throw new Error("Impossible de supprimer un client ayant des factures associées");
  }

  await prisma.customer.delete({
    where: { id: customerId },
  });

  revalidatePath("/dashboard/clients");
  return { success: true };
}

// --- Company Info ---

const companySchema = z.object({
  companyName: z.string().min(2, "Le nom est trop court"),
  companyAddress: z.string().min(5, "L'adresse est trop courte"),
  companyEmail: z.string().email("Email invalide"),
  companyLogo: z.string().optional(),
});

export async function updateCompanyInfo(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { errors: { _form: ["Non autorisé"] } };
  }

  let companyLogo = formData.get("companyLogo") as string | undefined;

  // Handle Base64 Image Upload
  if (companyLogo && companyLogo.startsWith("data:image")) {
    try {
      companyLogo = await saveImage(companyLogo);
    } catch (e) {
      return { errors: { _form: ["Erreur lors de la sauvegarde du logo"] } };
    }
  }

  const rawData = {
    companyName: formData.get("companyName"),
    companyAddress: formData.get("companyAddress"),
    companyEmail: formData.get("companyEmail"),
    companyLogo: companyLogo, 
  };

  const validatedResult = companySchema.safeParse(rawData);

  if (!validatedResult.success) {
    return {
      errors: validatedResult.error.flatten().fieldErrors,
    };
  }
  
  const validatedData = validatedResult.data;

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        companyName: validatedData.companyName,
        companyAddress: validatedData.companyAddress,
        companyEmail: validatedData.companyEmail,
        companyLogo: validatedData.companyLogo,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/onboarding");
    return { success: true };
  } catch (e) {
    console.error(e);
    return { errors: { _form: ["Erreur lors de la sauvegarde"] } };
  }
}
