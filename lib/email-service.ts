/**
 * Facturo Email Service (Premium Feature)
 * This is a placeholder for email sending logic.
 * In a real-world scenario, you would use services like 'Resend', 'Postmark', or 'Nodemailer'.
 */

export async function sendInvoiceEmail(invoice: any, clientEmail: string, companyInfo: any) {
  console.log(`Sending invoice ${invoice.id} to ${clientEmail}`);
  
  if (!clientEmail) {
    throw new Error("L'email du client est requis pour l'envoi direct.");
  }

  // Dummy delay to simulate sending
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  return {
    success: true,
    message: "L'email a été envoyé avec succès au client."
  };
}
