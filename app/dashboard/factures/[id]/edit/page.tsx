import { getInvoice } from "@/lib/actions";
import { EditInvoiceForm } from "@/components/dashboard/edit-invoice-form";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }

  const invoice = await getInvoice(id);

  if (!invoice) {
    notFound();
  }

  // Double check status server-side even if menu hides it
  if (invoice.status === "PAID" || invoice.status === "CANCELLED") {
    redirect("/dashboard");
  }

  return <EditInvoiceForm invoice={invoice} />;
}
