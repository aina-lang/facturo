"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Zap, Sparkles, Crown, Check } from "lucide-react";
import Link from "next/link";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  tier: "premium" | "vip";
}

export function UpgradeModal({ isOpen, onClose, tier }: UpgradeModalProps) {
  const isVip = tier === "vip";

  const features = isVip
    ? [
        "Factures récurrentes automatiques",
        "Paiement Stripe/Paypal intégré",
        "Statistiques business avancées",
        "Support prioritaire 24/7",
      ]
    : [
        "Factures illimitées (plus de limite de 5)",
        "Envoi direct par email aux clients",
        "Modèles de facture personnalisés",
        "Export Excel & PDF illimité",
      ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] border-2 border-primary/20 rounded-3xl p-0 overflow-hidden bg-background">
        <div
          className={`p-8 ${
            isVip
              ? "bg-linear-to-br from-amber-500/10 to-primary/10"
              : "bg-primary/5"
          }`}
        >
          <div className="flex justify-center mb-4">
            <div
              className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-lg ${
                isVip
                  ? "bg-amber-500 text-white shadow-amber-500/20"
                  : "bg-primary text-white shadow-primary/20"
              }`}
            >
              {isVip ? <Crown size={32} /> : <Sparkles size={32} />}
            </div>
          </div>
          <DialogHeader className="text-center space-y-2">
            <DialogTitle className="text-3xl font-black tracking-tight">
              Passez au niveau {isVip ? "VIP" : "Premium"}
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground font-medium">
              Débloquez toute la puissance de Facturo pour propulser votre
              business.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-8 space-y-6">
          <ul className="space-y-4">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 font-bold text-sm">
                <div
                  className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                    isVip
                      ? "bg-amber-500/10 text-amber-600"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Check size={14} strokeWidth={3} />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-4">
            <Link href="/pricing" className="w-full">
              <Button
                className={`w-full h-14 text-lg font-black rounded-2xl shadow-lg ${
                  isVip
                    ? "bg-amber-500 hover:bg-amber-600 shadow-amber-500/20"
                    : "shadow-primary/20"
                }`}
              >
                Découvrir les offres
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={onClose}
              className="font-bold text-muted-foreground rounded-xl"
            >
              Plus tard
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
