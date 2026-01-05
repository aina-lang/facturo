"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  ReceiptText,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  RefreshCw,
  X,
  Users,
} from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      protected: true,
    },
    {
      href: "/dashboard/clients",
      label: "Clients",
      icon: Users,
      protected: true,
    },
    {
      href: "/dashboard/recurrence",
      label: "Récurrence",
      icon: RefreshCw,
      protected: true,
    },
    { href: "/pricing", label: "Tarifs" },
    {
      href: "/dashboard/settings",
      label: "Paramètres",
      icon: Settings,
      protected: true,
    },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex items-center gap-3 transition-transform hover:scale-105"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <ReceiptText size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-foreground">
              Facturo
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => {
            if (link.protected && !session) return null;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            );
          })}

          <div className="h-6 w-px bg-primary/10 mx-2" />

          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard">
                <Button className="h-11 px-6 font-black shadow-lg shadow-primary/20 rounded-xl">
                  Mon Espace
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut()}
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
              >
                <LogOut size={18} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" className="font-bold">
                  Connexion
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="h-11 px-6 font-black shadow-lg shadow-primary/20 rounded-xl">
                  Démarrer
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-xl"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-background border-b border-primary/10 p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-4 duration-300 shadow-2xl z-50">
          {navLinks.map((link) => {
            if (link.protected && !session) return null;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-black hover:text-primary transition-colors py-3 flex items-center gap-3 border-b border-primary/5 last:border-0"
              >
                {link.icon && <link.icon size={20} className="text-primary" />}
                {link.label}
              </Link>
            );
          })}

          <div className="pt-4 flex flex-col gap-3">
            {!session ? (
              <>
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-2xl font-black text-lg"
                  >
                    Se connecter
                  </Button>
                </Link>
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full h-14 rounded-2xl font-black text-lg shadow-lg shadow-primary/20">
                    S'inscrire gratuitement
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  signOut();
                  setIsMenuOpen(false);
                }}
                className="w-full h-14 rounded-2xl font-black text-lg text-destructive border-destructive/20 hover:bg-destructive/5"
              >
                <LogOut size={20} className="mr-2" />
                Déconnexion
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
