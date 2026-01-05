"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteCustomer } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { CreateClientDialog } from "@/components/modals/create-client-dialog";
import { BeautifulDialog } from "@/components/ui/beautiful-dialog";

interface CustomerActionsProps {
  customer: any;
}

export function CustomerActions({ customer }: CustomerActionsProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteCustomer(customer.id);
      router.refresh();
      setShowDeleteModal(false);
    } catch (error: any) {
      console.error(error);
      setError(error.message || "Erreur lors de la suppression");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="rounded-2xl border-2 border-primary/5 shadow-xl"
        >
          <DropdownMenuLabel className="font-black italic text-xs uppercase tracking-widest text-muted-foreground px-4 py-2">
            Gestion Client
          </DropdownMenuLabel>

          <CreateClientDialog
            customer={customer}
            trigger={
              <DropdownMenuItem
                onSelect={(e) => e.preventDefault()}
                className="cursor-pointer px-4 py-3 font-bold gap-3"
              >
                <Pencil className="h-4 w-4 text-amber-500" />
                Modifier les infos
              </DropdownMenuItem>
            }
          />

          <DropdownMenuSeparator className="bg-primary/5" />

          <DropdownMenuItem
            className="cursor-pointer px-4 py-3 font-bold text-red-500 gap-3 focus:text-red-600 focus:bg-red-50"
            onSelect={() => setShowDeleteModal(true)}
          >
            <Trash2 className="h-4 w-4" />
            Supprimer le client
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <BeautifulDialog
        isOpen={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Supprimer ce client ?"
        description="Cette action est irréversible. Le client sera définitivement supprimé de votre base."
        icon={AlertTriangle}
        variant="danger"
      >
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-red-50 border border-red-100 italic font-medium text-red-600">
            Êtes-vous sûr de vouloir supprimer{" "}
            <span className="font-black">{customer.name}</span> ? Cette action
            n'est possible que si aucune facture n'est liée à ce client.
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 font-bold text-amber-600 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-xl font-bold"
              onClick={() => setShowDeleteModal(false)}
              disabled={isDeleting}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              className="flex-1 h-12 rounded-xl font-black shadow-lg shadow-red-500/20"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Suppression...
                </>
              ) : (
                "Oui, supprimer"
              )}
            </Button>
          </div>
        </div>
      </BeautifulDialog>
    </>
  );
}
