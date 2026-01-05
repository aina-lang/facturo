"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCustomer, updateCustomer } from "@/lib/actions";
import { Loader2, UserPlus, Pencil } from "lucide-react";
import { BeautifulDialog } from "@/components/ui/beautiful-dialog";

interface CreateClientDialogProps {
  onClientCreated?: (client: any) => void;
  trigger?: React.ReactNode;
  customer?: any; // If provided, it's an EDIT dialog
}

export function CreateClientDialog({
  onClientCreated,
  trigger,
  customer,
}: CreateClientDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEdit = !!customer;

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setError(null);
    try {
      let result;
      if (isEdit) {
        result = await updateCustomer(customer.id, formData);
      } else {
        result = await createCustomer(formData);
      }

      if (result.errors) {
        setError(Object.values(result.errors).flat().join(", "));
      } else if (result.success) {
        setOpen(false);
        if (onClientCreated) {
          onClientCreated(result.customer || customer);
        }
      }
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Une erreur est survenue.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="inline-block cursor-pointer"
      >
        {trigger || (
          <Button
            variant="outline"
            size="sm"
            className="gap-2 rounded-xl font-bold"
          >
            {isEdit ? <Pencil size={16} /> : <UserPlus size={16} />}
            {isEdit ? "Modifier" : "Nouveau Client"}
          </Button>
        )}
      </div>

      <BeautifulDialog
        isOpen={open}
        onOpenChange={setOpen}
        title={isEdit ? "Modifier le client" : "Ajouter un client"}
        description={
          isEdit
            ? "Mettez à jour les informations du client."
            : "Créez une fiche client pour vos factures."
        }
        icon={isEdit ? Pencil : UserPlus}
      >
        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="font-bold text-sm">
                Nom / Entreprise
              </Label>
              <Input
                id="name"
                name="name"
                required
                placeholder="ex: Jean Dupont"
                className="h-12 rounded-xl border-primary/10"
                defaultValue={customer?.name}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="font-bold text-sm">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jean@example.com"
                className="h-12 rounded-xl border-primary/10"
                defaultValue={customer?.email}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address" className="font-bold text-sm">
                Adresse (Optionnel)
              </Label>
              <Input
                id="address"
                name="address"
                placeholder="123 Rue de la Paix..."
                className="h-12 rounded-xl border-primary/10"
                defaultValue={customer?.address}
              />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-bold bg-red-50 p-3 rounded-xl border border-red-100 italic">
              {error}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1 h-12 rounded-xl font-bold"
              onClick={() => setOpen(false)}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 h-12 rounded-xl font-black shadow-lg shadow-primary/20"
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEdit ? "Enregistrer" : "Créer le client"}
            </Button>
          </div>
        </form>
      </BeautifulDialog>
    </>
  );
}
