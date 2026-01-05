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
import { RefreshCw, Calendar, Plus, Crown, Info } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function RecurringPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { subscription: true },
  });

  const plan = user?.subscription?.plan || "FREE";

  if (plan !== "VIP") {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[70vh] text-center">
        <div className="h-24 w-24 rounded-3xl bg-amber-500 text-white shadow-2xl shadow-amber-500/20 flex items-center justify-center mb-8 animate-bounce">
          <Crown size={48} />
        </div>
        <h1 className="text-4xl font-black mb-4 tracking-tighter">
          La Récurrence est réservée aux membres VIP
        </h1>
        <p className="text-xl text-muted-foreground max-w-md font-medium mb-10 italic">
          Automatisez votre business et gagnez du temps chaque mois en passant
          au plan VIP.
        </p>
        <Link href="/pricing">
          <Button
            size="lg"
            className="h-16 px-12 text-xl font-black rounded-2xl bg-amber-500 hover:bg-amber-600 shadow-xl shadow-amber-500/20"
          >
            Devenir VIP Maintenant
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="h-16 w-16 rounded-[1.5rem] bg-amber-500/10 flex items-center justify-center text-amber-600 shadow-inner border-2 border-amber-500/5">
            <RefreshCw size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight">
              Factures Récurrentes
            </h1>
            <p className="text-muted-foreground font-medium italic">
              Automatisez vos encaissements mensuels
            </p>
          </div>
        </div>
        <Button
          size="lg"
          className="h-14 px-8 font-black rounded-2xl bg-amber-500 hover:bg-amber-600 shadow-xl shadow-amber-500/10 flex items-center gap-2"
        >
          <Plus size={24} />
          Nouvel Abonnement
        </Button>
      </div>

      <div className="grid gap-8">
        <Card className="border-2 border-amber-500/10 rounded-[2.5rem] bg-amber-500/5 overflow-hidden">
          <CardContent className="p-10 flex flex-col md:flex-row items-center gap-8">
            <div className="h-20 w-20 rounded-3xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
              <Info size={40} />
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="text-2xl font-black tracking-tight text-amber-900">
                Comment ça marche ?
              </h3>
              <p className="text-amber-800/80 font-bold">
                Configurez un montant, une fréquence et un client. Facturo
                générera et enverra automatiquement la facture à la date prévue
                chaque mois.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h3 className="text-2xl font-black">Abonnements actifs</h3>
          <Card className="border-dashed border-2 rounded-[2rem] bg-muted/20">
            <CardContent className="flex flex-col items-center justify-center py-24 text-center">
              <div className="h-20 w-20 rounded-3xl bg-muted/50 flex items-center justify-center mb-6">
                <Calendar className="text-muted-foreground/30" size={40} />
              </div>
              <h4 className="text-xl font-black mb-1">
                Aucune récurrence configurée
              </h4>
              <p className="text-muted-foreground font-medium max-w-sm italic mb-8">
                C'est calme ici ! Commencez à automatiser vos rentrées d'argent
                régulières.
              </p>
              <Button
                variant="outline"
                className="h-12 border-amber-500 text-amber-600 font-black rounded-xl hover:bg-amber-500/5"
              >
                Créer ma première récurrence
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
