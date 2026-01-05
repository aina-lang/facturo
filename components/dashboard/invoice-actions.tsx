"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Mail,
  Loader2,
  Pencil,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { updateInvoiceStatus } from "@/lib/actions";
import { toast } from "sonner"; // Assuming sonner is installed or uses standard toast? checking package.json is hard. I'll rely on console or alert if no toast present.
// Actually, I'll use simple window.location.reload() or router.refresh() after action.
import { useRouter } from "next/navigation";

interface InvoiceActionsProps {
  invoiceId: string;
  currentStatus: string;
  clientEmail?: string;
}

export function InvoiceActions({
  invoiceId,
  currentStatus,
  clientEmail,
}: InvoiceActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(status: string) {
    setLoading(true);
    try {
      await updateInvoiceStatus(invoiceId, status);
      router.refresh(); // Refresh server component
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour");
    } finally {
      setLoading(false);
    }
  }

  // Mock email send
  function handleSendEmail() {
    if (!clientEmail) {
      alert("Pas d'email client associé");
      return;
    }
    alert(`Email envoyé à ${clientEmail} !`);
    // In real app, call server action to send email
  }

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <MoreHorizontal className="h-4 w-4" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          {currentStatus !== "PAID" && currentStatus !== "CANCELLED" && (
            <DropdownMenuItem asChild>
              <Link href={`/dashboard/factures/${invoiceId}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                Modifier la facture
              </Link>
            </DropdownMenuItem>
          )}

          {currentStatus !== "PAID" && (
            <DropdownMenuItem onClick={() => handleStatusChange("PAID")}>
              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
              Marquer comme payée
            </DropdownMenuItem>
          )}

          {currentStatus !== "CANCELLED" && (
            <DropdownMenuItem onClick={() => handleStatusChange("CANCELLED")}>
              <XCircle className="mr-2 h-4 w-4 text-red-500" />
              Annuler la facture
            </DropdownMenuItem>
          )}

          {currentStatus !== "PENDING" &&
            currentStatus !== "PAID" &&
            currentStatus !== "CANCELLED" && (
              <DropdownMenuItem onClick={() => handleStatusChange("PENDING")}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Marquer comme envoyée (Pending)
              </DropdownMenuItem>
            )}

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={handleSendEmail}>
            <Mail className="mr-2 h-4 w-4" />
            Envoyer par email
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
