"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ReceiptText, Chrome, Sparkles, Zap, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 bg-white relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-200 via-pink-200 to-cyan-200" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-40 animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-40 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-violet-300 to-fuchsia-300 rounded-full blur-3xl opacity-30" />
      </div>

      {/* Floating decorative elements */}
      <div
        className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl blur-sm opacity-50 animate-bounce"
        style={{ animationDuration: "3s" }}
      />
      <div
        className="absolute bottom-20 right-10 w-12 h-12 bg-gradient-to-br from-green-300 to-cyan-400 rounded-full blur-sm opacity-50 animate-bounce"
        style={{ animationDuration: "4s", animationDelay: "0.5s" }}
      />
      <div
        className="absolute top-1/2 right-20 w-10 h-10 bg-gradient-to-br from-pink-300 to-purple-400 rounded-xl blur-sm opacity-40 animate-bounce"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      />

      <div className="w-full max-w-md space-y-8 rounded-3xl border-2 border-purple-200 bg-white/80 backdrop-blur-xl p-10 shadow-2xl shadow-purple-300/30 relative z-10">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-300 to-pink-300 rounded-3xl blur-xl opacity-20 -z-10" />

        <div className="text-center">
          <div
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-6 shadow-lg shadow-purple-400/50 hover:scale-110 transition-transform duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <ReceiptText
              size={32}
              className={isHovered ? "animate-pulse" : ""}
            />
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-3">
            Bienvenue sur{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Facturo
            </span>
          </h1>

          <p className="text-slate-600 text-lg">
            Connectez-vous pour commencer à facturer
          </p>
        </div>

        <div className="mt-10 space-y-5">
          <Button
            onClick={() => {
              setIsLoading(true);
              signIn("google", { callbackUrl: "/dashboard" });
            }}
            disabled={isLoading}
            className="w-full h-14 flex items-center justify-center gap-3 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-xl shadow-purple-400/40 hover:shadow-purple-400/60 hover:scale-105 transition-all duration-300 group border-0 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={24} className="animate-spin" />
                Connexion en cours...
              </>
            ) : (
              <>
                <Chrome
                  size={24}
                  className="group-hover:rotate-12 transition-transform duration-300"
                />
                Continuer avec Google
                <Sparkles
                  size={20}
                  className="ml-auto opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </>
            )}
          </Button>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-purple-200" />
            </div>
            <div className="relative flex justify-center text-sm uppercase">
              <span className="bg-white px-4 text-slate-500 font-semibold">
                Ou accès rapide
              </span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full h-14 flex items-center justify-center gap-3 text-lg font-semibold border-2 border-cyan-300 text-cyan-700 hover:bg-cyan-50 hover:border-cyan-400 hover:scale-105 transition-all duration-300 group"
          >
            <Zap
              size={24}
              className="text-yellow-500 group-hover:rotate-12 transition-transform duration-300"
            />
            Démo rapide
          </Button>

          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-purple-300" />
              <span>Sécurisé et crypté</span>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-purple-300" />
            </div>

            <p className="text-center text-sm text-slate-500 leading-relaxed">
              En continuant, vous acceptez nos{" "}
              <a
                href="#"
                className="text-purple-600 underline hover:text-purple-700 transition-colors font-medium"
              >
                Conditions d'utilisation
              </a>{" "}
              et notre{" "}
              <a
                href="#"
                className="text-purple-600 underline hover:text-purple-700 transition-colors font-medium"
              >
                Politique de confidentialité
              </a>
              .
            </p>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-b-3xl" />
      </div>
    </div>
  );
}
