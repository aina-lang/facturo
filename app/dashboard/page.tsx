import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Receipt, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { InvoiceActions } from "@/components/dashboard/invoice-actions";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { subscription: true },
  });

  if (!user?.companyName) {
    redirect("/onboarding");
  }

  const plan = user.subscription?.plan || "FREE";

  const invoices = await prisma.invoice.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: { customer: true }, // Include Customer
  });

  const totalAmount = invoices.reduce(
    (acc: number, inv: any) => acc + inv.amount,
    0
  );

  // Month stats for Free tier
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const currentMonthInvoices = invoices.filter(
    (i: any) => new Date(i.createdAt) >= startOfMonth
  ).length;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-4xl font-extrabold tracking-tight">
              Vos Factures
            </h1>
            <div
              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                plan === "VIP"
                  ? "bg-amber-500 text-white"
                  : plan === "PREMIUM"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              Plan {plan}
            </div>
          </div>
          <p className="text-muted-foreground text-lg font-medium">
            Gérez votre business en toute simplicité.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/factures/new">
            <Button
              size="lg"
              className="h-12 px-6 font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              <Plus size={20} />
              Nouvelle Facture
            </Button>
          </Link>
        </div>
      </div>

      {/* Plan Status / Limit for Free */}
      {plan === "FREE" && (
        <div className="mb-8 p-6 rounded-3xl bg-primary/5 border-2 border-primary/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
              <Receipt size={24} />
            </div>
            <div>
              <p className="font-black text-lg">Utilisation mensuelle</p>
              <p className="text-sm text-muted-foreground font-bold">
                {currentMonthInvoices} / 5 factures ce mois-ci
              </p>
            </div>
          </div>
          <Link href="/pricing">
            <Button
              variant="outline"
              className="font-black rounded-xl border-primary text-primary hover:bg-primary/5"
            >
              Passer en Illimité
            </Button>
          </Link>
        </div>
      )}

      {/* Simplified Hero Stat */}
      <div className="mb-12">
        <div className="p-10 rounded-[2.5rem] bg-primary text-primary-foreground shadow-2xl shadow-primary/20 flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-white/10">
          <div className="space-y-1">
            <p className="text-primary-foreground/70 font-bold uppercase tracking-[0.2em] text-xs">
              Total encaissé
            </p>
            <h2 className="text-6xl font-black italic tracking-tighter tabular-nums">
              {totalAmount.toLocaleString()} €
            </h2>
          </div>
          <div className="flex gap-12 text-center shrink-0">
            <div className="space-y-1">
              <p className="text-primary-foreground/70 text-xs font-bold uppercase tracking-widest">
                Factures
              </p>
              <p className="text-4xl font-black">{invoices.length}</p>
            </div>
            <div className="w-px h-16 bg-primary-foreground/20 hidden md:block" />
            <div className="space-y-1">
              <p className="text-primary-foreground/70 text-xs font-bold uppercase tracking-widest">
                Payées
              </p>
              <p className="text-4xl font-black">
                {
                  invoices.filter(
                    (i: any) => i.status === "paid" || i.status === "PAID"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      <QuickActions plan={plan} />

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-3xl font-black tracking-tight">
            Historique récent
          </h3>
          <Button
            variant="ghost"
            className="font-bold text-muted-foreground hover:text-primary"
          >
            Tout voir
          </Button>
        </div>

        {invoices.length === 0 ? (
          <Card className="border-dashed border-2 bg-muted/20 rounded-3xl">
            <CardContent className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 bg-muted/50 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
                <Receipt className="text-muted-foreground/30" size={40} />
              </div>
              <h4 className="text-2xl font-black mb-2">Prêt à facturer ?</h4>
              <p className="text-muted-foreground font-medium mb-8 max-w-sm">
                Votre historique est vide. Créez votre première facture et
                suivez vos revenus en temps réel.
              </p>
              <Link href="/dashboard/factures/new">
                <Button
                  size="lg"
                  className="h-14 px-10 text-lg font-black rounded-2xl shadow-xl shadow-primary/10"
                >
                  Créer ma première facture
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {invoices.map((invoice: any) => {
              const statusColors: Record<string, string> = {
                DRAFT: "bg-slate-100 text-slate-700 border-slate-200",
                PENDING: "bg-orange-100 text-orange-700 border-orange-200",
                PAID: "bg-green-100 text-green-700 border-green-200",
                CANCELLED: "bg-red-100 text-red-700 border-red-200",
                OVERDUE: "bg-red-50 text-red-600 border-red-200 font-bold",
              };

              const statusLabels: Record<string, string> = {
                DRAFT: "Brouillon",
                PENDING: "En attente",
                PAID: "Payée",
                CANCELLED: "Annulée",
                OVERDUE: "En retard",
              };

              const normalizedStatus =
                invoice.status === "paid"
                  ? "PAID"
                  : invoice.status === "pending"
                  ? "PENDING"
                  : invoice.status;

              const badgeClass =
                statusColors[normalizedStatus] || statusColors.DRAFT;
              const label = statusLabels[normalizedStatus] || normalizedStatus;

              return (
                <Card
                  key={invoice.id}
                  className="hover:border-primary/50 transition-all group overflow-visible border-2 border-border/50 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-primary/5 relative"
                >
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-6">
                      <div
                        className={cn(
                          "h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border",
                          badgeClass
                        )}
                      >
                        {normalizedStatus === "PAID" ? (
                          <CheckCircle size={28} />
                        ) : (
                          <Clock size={28} />
                        )}
                      </div>
                      <div>
                        <h4 className="font-black text-xl group-hover:text-primary transition-colors leading-tight">
                          {invoice.title}
                        </h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-bold">
                          <span>
                            {new Date(invoice.date).toLocaleDateString(
                              "fr-FR",
                              {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              }
                            )}
                          </span>
                          {invoice.customer && (
                            <>
                              <span>•</span>
                              <span className="text-primary">
                                {invoice.customer.name}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 sm:gap-10">
                      <div className="hidden md:block">
                        <div
                          className={cn(
                            "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border",
                            badgeClass
                          )}
                        >
                          {label}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-black text-3xl tabular-nums">
                          {invoice.amount.toLocaleString()} €
                        </div>
                      </div>

                      <InvoiceActions
                        invoiceId={invoice.id}
                        currentStatus={normalizedStatus}
                        clientEmail={invoice.customer?.email}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
