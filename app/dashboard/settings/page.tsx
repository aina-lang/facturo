import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Settings as SettingsIcon,
  CreditCard,
  Building2,
  ShieldCheck,
  Mail,
  Zap,
  Crown,
} from "lucide-react";
import { redirect } from "next/navigation";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { subscription: true },
  });

  const plan = user?.subscription?.plan || "FREE";

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center gap-4 mb-10">
        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
          <SettingsIcon size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black tracking-tight">Paramètres</h1>
          <p className="text-muted-foreground font-medium italic">
            Personnalisez votre expérience Facturo
          </p>
        </div>
      </div>

      <div className="grid gap-10">
        {/* Subscription Card */}
        <Card className="border-2 border-primary/10 rounded-[2rem] overflow-hidden shadow-xl shadow-primary/5">
          <CardHeader className="bg-primary/5 border-b border-primary/10 p-8">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <CardTitle className="text-2xl font-black">
                  Votre Abonnement
                </CardTitle>
                <CardDescription className="text-muted-foreground font-bold">
                  Gérez votre plan et vos limites
                </CardDescription>
              </div>
              <div
                className={`px-4 py-2 rounded-2xl flex items-center gap-2 font-black text-xs uppercase tracking-widest ${
                  plan === "VIP"
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20"
                    : plan === "PREMIUM"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {plan === "VIP" ? (
                  <Crown size={16} />
                ) : plan === "PREMIUM" ? (
                  <Zap size={16} />
                ) : (
                  <ShieldCheck size={16} />
                )}
                Plan {plan}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="font-bold text-lg">
                  {plan === "FREE"
                    ? "Passez à l'étape supérieure"
                    : "Vous profitez d'un accès illimité"}
                </p>
                <p className="text-sm text-muted-foreground font-medium max-w-md">
                  {plan === "FREE"
                    ? "Le plan Gratuit est limité à 5 factures par mois. Débloquez l'envoi direct par email et l'export Excel avec le Premium."
                    : "Votre abonnement est actif. Merci de nous faire confiance pour votre business !"}
                </p>
              </div>
              <Button
                size="lg"
                className="rounded-2xl h-14 px-8 font-black shadow-lg shadow-primary/20"
              >
                {plan === "FREE" ? "Changer de plan" : "Gérer via Stripe"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Company Info Card */}
        <Card className="border-2 border-primary/5 rounded-[2rem] shadow-lg shadow-primary/5">
          <CardHeader className="p-8">
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="text-primary" size={24} />
              <CardTitle className="text-2xl font-black">
                Informations Entreprise
              </CardTitle>
            </div>
            <CardDescription className="font-medium text-muted-foreground font-bold">
              Ces informations apparaîtront sur vos factures
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold text-sm">Nom de l'entreprise</Label>
                <Input
                  defaultValue={user?.companyName || ""}
                  className="h-12 rounded-xl border-primary/5"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-sm">Email professionnel</Label>
                <Input
                  defaultValue={user?.companyEmail || ""}
                  className="h-12 rounded-xl border-primary/5"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-sm">Adresse du siège</Label>
              <Input
                defaultValue={user?.companyAddress || ""}
                className="h-12 rounded-xl border-primary/5"
              />
            </div>
            <Button
              variant="outline"
              className="h-12 rounded-xl border-primary text-primary font-bold hover:bg-primary/5"
            >
              Enregistrer les modifications
            </Button>
          </CardContent>
        </Card>

        {/* VIP Integrations Gated */}
        <Card
          className={`border-2 rounded-[2rem] transition-all overflow-hidden ${
            plan === "VIP"
              ? "border-amber-500/20 shadow-amber-500/5"
              : "border-dashed border-muted bg-muted/20 opacity-80"
          }`}
        >
          <CardHeader className="p-8">
            <div className="flex justify-between">
              <div className="flex items-center gap-3">
                <CreditCard
                  className={
                    plan === "VIP" ? "text-amber-500" : "text-muted-foreground"
                  }
                  size={24}
                />
                <CardTitle className="text-2xl font-black">
                  Intégrations de Paiement
                </CardTitle>
              </div>
              {plan !== "VIP" && (
                <div className="bg-amber-500 text-white px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                  <Crown size={12} /> Exclusif VIP
                </div>
              )}
            </div>
            <CardDescription className="font-medium font-bold">
              Connectez Stripe ou PayPal pour être payé directement
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            {plan === "VIP" ? (
              <div className="flex items-center justify-between p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
                    <CreditCard size={24} />
                  </div>
                  <div>
                    <p className="font-black">Connecter Stripe</p>
                    <p className="text-xs text-muted-foreground font-medium italic">
                      Recevez des paiements par carte bancaire
                    </p>
                  </div>
                </div>
                <Button className="bg-amber-500 hover:bg-amber-600 font-bold rounded-xl h-11">
                  Configurer
                </Button>
              </div>
            ) : (
              <div className="text-center py-10 space-y-4">
                <p className="text-muted-foreground font-medium italic">
                  Devenez VIP pour automatiser vos paiements en ligne.
                </p>
                <Button
                  variant="ghost"
                  className="text-amber-600 font-black hover:bg-amber-500/10"
                >
                  Découvrir le plan VIP
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
