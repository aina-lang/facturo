"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Zap, Loader2, Sparkles, Crown, Rocket } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: "0€",
    description: "Parfait pour débuter sereinement",
    features: [
      "5 factures par mois",
      "Export PDF standard",
      "Logo & Coordonnées",
      "Suivi clients basique",
      "Support standard",
    ],
    buttonText: "Plan Actuel",
    variant: "outline" as const,
    priceId: null,
    icon: <Zap size={32} className="text-cyan-500" />,
    gradient: "from-cyan-50 to-blue-50",
    borderColor: "border-cyan-200",
    glowColor: "shadow-cyan-300/20",
  },
  {
    name: "Premium",
    price: "19€",
    description: "Le choix des freelances sérieux",
    features: [
      "Factures illimitées",
      "Export PDF + Excel",
      "Modèles personnalisables",
      "Relances automatiques",
      "Envoi direct par email",
      "Support prioritaire",
    ],
    buttonText: "Passer au Premium",
    variant: "default" as const,
    priceId:
      process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID || "price_premium_id",
    isPopular: true,
    icon: <Sparkles size={32} className="text-purple-500" />,
    gradient: "from-purple-50 to-pink-50",
    borderColor: "border-purple-300",
    glowColor: "shadow-purple-400/30",
  },
  {
    name: "VIP",
    price: "49€",
    description: "La puissance totale pour votre business",
    features: [
      "Tout le Premium",
      "Factures récurrentes",
      "Paiement Stripe/Paypal",
      "Stats & Analytics avancés",
      "Export JSON/CSV",
      "Envoi auto des factures",
      "Support ultra-réactif",
    ],
    buttonText: "Devenir VIP",
    variant: "default" as const,
    priceId: process.env.NEXT_PUBLIC_STRIPE_VIP_PRICE_ID || "price_vip_id",
    icon: <Crown size={32} className="text-yellow-500" />,
    gradient: "from-yellow-50 to-orange-50",
    borderColor: "border-yellow-300",
    glowColor: "shadow-yellow-400/30",
  },
];

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (priceId: string | null) => {
    if (!priceId) return;
    setLoading(priceId);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      if (!response.ok) throw new Error("Erreur lors de l'appel à Stripe");

      const data = await response.json();
      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors de l'initialisation du paiement.");
      setLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-200 via-pink-200 to-cyan-200" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-40 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full blur-3xl opacity-30" />
      </div>

      {/* Floating elements */}
      <div
        className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-pink-300 to-purple-400 rounded-2xl blur-sm opacity-40 animate-bounce"
        style={{ animationDuration: "3s" }}
      />
      <div
        className="absolute bottom-20 right-10 w-12 h-12 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full blur-sm opacity-40 animate-bounce"
        style={{ animationDuration: "4s", animationDelay: "0.5s" }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-14 h-14 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-xl blur-sm opacity-40 animate-bounce"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 py-24 max-w-7xl relative z-10">
        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 px-5 py-2 text-sm font-semibold text-purple-700 mb-4 hover:scale-105 transition-transform duration-300 shadow-sm">
            <Rocket size={16} className="text-pink-500" />
            <span>Choisissez votre plan</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-900">
            Un prix simple, pour une{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              croissance
            </span>{" "}
            rapide
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à l'étape actuelle de votre
            aventure. Passez à la vitesse supérieure quand vous êtes prêt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 ${
                plan.borderColor
              } ${plan.glowColor} shadow-xl bg-gradient-to-br ${
                plan.gradient
              } ${
                plan.isPopular ? "ring-4 ring-purple-300 ring-opacity-50" : ""
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 text-xs font-black uppercase tracking-widest rounded-bl-2xl shadow-lg">
                  ⭐ Populaire
                </div>
              )}

              <CardHeader className="text-center pt-10">
                <div className="mx-auto mb-4 p-4 bg-white rounded-2xl shadow-lg w-fit">
                  {plan.icon}
                </div>
                <CardTitle className="text-2xl font-black uppercase tracking-tight text-slate-900">
                  {plan.name}
                </CardTitle>
                <div className="mt-4 flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-black text-slate-900">
                    {plan.price}
                  </span>
                  <span className="text-slate-600 font-medium">/mois</span>
                </div>
                <p className="text-sm text-slate-600 font-medium mt-4">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="flex-grow pt-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pb-10 pt-6">
                <Button
                  className={`w-full h-14 text-lg font-black rounded-2xl transition-all shadow-lg hover:shadow-xl hover:scale-105 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white"
                      : plan.variant === "outline"
                      ? "border-2 border-slate-300 text-slate-700 hover:bg-slate-50"
                      : "bg-gradient-to-r from-slate-700 to-slate-900 hover:from-slate-600 hover:to-slate-800 text-white"
                  }`}
                  disabled={loading === plan.priceId}
                  onClick={() => handleCheckout(plan.priceId)}
                >
                  {loading === plan.priceId && (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  )}
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 text-center shadow-xl">
          <p className="font-bold text-slate-700 text-lg">
            Vous avez des besoins spécifiques ?{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent cursor-pointer hover:underline">
              Contactez-nous
            </span>{" "}
            pour un plan sur mesure. ✨
          </p>
        </div>
      </div>
    </div>
  );
}
