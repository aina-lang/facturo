import Link from "next/link";
import { ReceiptText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-muted/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/10">
                <ReceiptText size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">Facturo</span>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm">
              La solution de facturation la plus rapide pour les freelances qui
              veulent se concentrer sur leur travail, pas sur la paperasse.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-foreground text-sm uppercase tracking-wider">
              Produit
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-primary transition-colors"
                >
                  Tarifs
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-primary transition-colors"
                >
                  Se connecter
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-foreground text-sm uppercase tracking-wider">
              Légal
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  CGU / CGV
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary/5 text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Facturo. Fait avec passion pour les
            créateurs.
          </p>
        </div>
      </div>
    </footer>
  );
}
