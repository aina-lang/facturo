"use client";

import { updateInvoice } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ReceiptText, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ClientCombobox } from "@/components/ui/client-combobox";

interface EditInvoiceFormProps {
  invoice: any; // Type this properly if needed
}

export function EditInvoiceForm({ invoice }: EditInvoiceFormProps) {
  const [isPending, setIsPending] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    invoice.customerId || ""
  );

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    if (selectedCustomerId) {
      formData.set("customerId", selectedCustomerId);
    }

    try {
      await updateInvoice(invoice.id, formData);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Une erreur est survenue");
      setIsPending(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-bold"
      >
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>

      <div className="max-w-2xl mx-auto">
        <Card className="border-2 border-primary/10 shadow-xl shadow-primary/5 rounded-3xl overflow-hidden">
          <CardHeader className="bg-primary/5 pb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary text-primary-foreground rounded-2xl shadow-lg shadow-primary/20">
                <ReceiptText size={24} />
              </div>
              <CardTitle className="text-2xl font-black">
                Modifier la Facture
              </CardTitle>
            </div>
            <p className="text-muted-foreground font-medium">
              Modifiez votre facture professionnelle.
            </p>
          </CardHeader>
          <CardContent className="pt-8">
            <form action={handleSubmit} className="space-y-6">
              {/* Client Selection */}
              <div className="space-y-2">
                <Label className="font-bold text-sm">Client</Label>
                <ClientCombobox
                  value={selectedCustomerId}
                  onSelect={setSelectedCustomerId}
                />
                <input
                  type="hidden"
                  name="customerId"
                  value={selectedCustomerId}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="font-bold text-sm">
                  Titre de la facture
                </Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="ex: Prestation Web - Avril 2024"
                  required
                  defaultValue={invoice.title}
                  className="h-14 text-lg rounded-2xl border-primary/10 focus:border-primary/50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="amount" className="font-bold text-sm">
                    Montant (€)
                  </Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    required
                    defaultValue={invoice.amount}
                    className="h-14 text-lg rounded-2xl border-primary/10 focus:border-primary/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date" className="font-bold text-sm">
                    Date de facturation
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    defaultValue={
                      invoice.date
                        ? new Date(invoice.date).toISOString().split("T")[0]
                        : ""
                    }
                    className="h-14 text-lg rounded-2xl border-primary/10 focus:border-primary/50"
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full h-14 text-xl font-bold rounded-2xl shadow-lg shadow-primary/20"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Mise à jour...
                    </>
                  ) : (
                    "Enregistrer les modifications"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
