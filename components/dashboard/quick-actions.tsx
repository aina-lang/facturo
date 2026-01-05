"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Download, RefreshCw, PieChart } from "lucide-react";
import { UpgradeModal } from "@/components/modals/upgrade-modal";

interface QuickActionsProps {
  plan: string;
}

export function QuickActions({ plan }: QuickActionsProps) {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    tier: "premium" | "vip";
  }>({
    isOpen: false,
    tier: "premium",
  });

  const handleAction = (requiredTier: "PREMIUM" | "VIP") => {
    if (plan === "VIP") return; // VIP has access to everything
    if (requiredTier === "PREMIUM" && plan === "PREMIUM") return;

    setModalState({
      isOpen: true,
      tier: requiredTier.toLowerCase() as "premium" | "vip",
    });
  };

  return (
    <>
      <UpgradeModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        tier={modalState.tier}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card
          onClick={() => handleAction("PREMIUM")}
          className="border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group"
        >
          <CardContent className="p-6">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all mb-4 ${
                plan === "FREE"
                  ? "bg-muted text-muted-foreground group-hover:bg-primary/5"
                  : "bg-primary/10 text-primary"
              }`}
            >
              <Download size={24} />
            </div>
            <h4 className="font-bold text-lg mb-1">Export Excel</h4>
            <p className="text-xs text-muted-foreground font-medium">
              Téléchargez toutes vos données en format .xlsx
            </p>
          </CardContent>
        </Card>

        <Card
          onClick={() => handleAction("VIP")}
          className="border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group"
        >
          <CardContent className="p-6">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all mb-4 ${
                plan === "VIP"
                  ? "bg-amber-500/10 text-amber-600"
                  : "bg-muted text-muted-foreground group-hover:bg-primary/5"
              }`}
            >
              <RefreshCw size={24} />
            </div>
            <h4 className="font-bold text-lg mb-1">Récurrence</h4>
            <p className="text-xs text-muted-foreground font-medium">
              Automatisez l'envoi mensuel de vos factures
            </p>
          </CardContent>
        </Card>

        <Card
          onClick={() => handleAction("VIP")}
          className="border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group"
        >
          <CardContent className="p-6">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all mb-4 ${
                plan === "VIP"
                  ? "bg-amber-500/10 text-amber-600"
                  : "bg-muted text-muted-foreground group-hover:bg-primary/5"
              }`}
            >
              <PieChart size={24} />
            </div>
            <h4 className="font-bold text-lg mb-1">Analyses</h4>
            <p className="text-xs text-muted-foreground font-medium">
              Découvrez vos tendances de revenus
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
