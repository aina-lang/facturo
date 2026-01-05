import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getCustomers } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  User,
  Users,
  Plus,
  ArrowLeft,
  Mail,
  MapPin,
  Receipt,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CustomerActions } from "@/components/dashboard/customer-actions";
import { CreateClientDialog } from "@/components/modals/create-client-dialog";

export default async function ClientsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const customers = await getCustomers();

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-bold"
      >
        <ArrowLeft size={16} />
        Retour au tableau de bord
      </Link>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Mes Clients
          </h1>
          <p className="text-muted-foreground text-lg font-medium">
            Gérez vos relations commerciales et contacts.
          </p>
        </div>
        <div className="flex gap-3">
          <CreateClientDialog
            trigger={
              <Button
                size="lg"
                className="h-12 px-6 font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                <Plus size={20} />
                Nouveau Client
              </Button>
            }
          />
        </div>
      </div>

      {customers.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/20 rounded-3xl">
          <CardContent className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-muted/50 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
              <Users className="text-muted-foreground/30" size={40} />
            </div>
            <h4 className="text-2xl font-black mb-2">
              Aucun client pour le moment
            </h4>
            <p className="text-muted-foreground font-medium mb-8 max-w-sm">
              Commencez par ajouter votre premier client pour simplifier la
              création de vos factures.
            </p>
            <CreateClientDialog
              trigger={
                <Button
                  size="lg"
                  className="h-14 px-10 text-lg font-black rounded-2xl shadow-xl shadow-primary/10"
                >
                  Ajouter mon premier client
                </Button>
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customers.map((customer: any) => (
            <Card
              key={customer.id}
              className="hover:border-primary/50 transition-all group border-2 border-border/50 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-primary/5 relative"
            >
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                    <User size={28} />
                  </div>
                  <CustomerActions customer={customer} />
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-black text-xl group-hover:text-primary transition-colors">
                      {customer.name}
                    </h4>
                    <div className="flex items-center gap-2 text-muted-foreground font-medium text-sm mt-1">
                      <Mail size={14} />
                      {customer.email}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                        Factures
                      </p>
                      <div className="flex items-center gap-2">
                        <Receipt size={16} className="text-primary" />
                        <span className="font-bold">
                          {customer._count.invoices}
                        </span>
                      </div>
                    </div>
                    {customer.address && (
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                          Lieu
                        </p>
                        <div className="flex items-center gap-2 truncate">
                          <MapPin size={16} className="text-primary" />
                          <span className="font-bold text-sm truncate">
                            {customer.address}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
