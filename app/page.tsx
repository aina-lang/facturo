import { Button } from "@/components/ui/button";
import { ReceiptText, CheckCircle2, ShieldCheck, Zap, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-white">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-200 via-pink-200 to-cyan-200" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-40 animate-pulse" />
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-violet-300 to-fuchsia-300 rounded-full blur-[150px] opacity-30" />
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-32 left-10 w-20 h-20 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl blur-sm opacity-50 animate-bounce" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-32 right-10 w-16 h-16 bg-gradient-to-br from-green-300 to-cyan-400 rounded-full blur-sm opacity-50 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }} />
        <div className="absolute top-1/3 right-20 w-14 h-14 bg-gradient-to-br from-pink-300 to-purple-400 rounded-xl blur-sm opacity-40 animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-200 px-5 py-2 text-sm font-semibold text-purple-700 mb-8 hover:scale-105 transition-transform duration-300 shadow-sm">
            <Sparkles size={16} className="text-yellow-500 animate-pulse" />
            <span>Facturation simplifiée pour freelances</span>
          </div>
          
          <h1 className="mx-auto max-w-4xl text-5xl font-black tracking-tight text-slate-900 sm:text-6xl md:text-7xl mb-8 drop-shadow-sm">
            Créez des factures{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              professionnelles
            </span>{" "}
            en 30 secondes
          </h1>
          
          <p className="mx-auto max-w-2xl text-xl text-slate-600 mb-12 leading-relaxed">
            Facturo est le micro SaaS le plus rapide pour gérer vos revenus. Pas
            de fioritures, juste l'essentiel pour être payé plus vite.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="h-16 px-10 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-2xl shadow-purple-400/50 hover:shadow-purple-400/70 hover:scale-105 transition-all duration-300 group"
            >
              Commencer maintenant — C'est gratuit
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-16 px-10 text-lg font-semibold border-2 border-purple-300 text-purple-700 hover:bg-purple-50 hover:border-purple-400 hover:scale-105 transition-all duration-300"
            >
              Voir la démo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-24 relative bg-gradient-to-b from-purple-50/50 to-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full blur-3xl opacity-40" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-black mb-4 text-slate-900">
            Pourquoi choisir Facturo?
          </h2>
          <p className="text-slate-600 mb-16 text-lg">
            Trois raisons qui font toute la différence
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="text-yellow-500" size={40} />,
                title: "Ultra Rapide",
                desc: "Interface minimaliste pour une saisie éclair.",
                gradient: "from-yellow-50 to-orange-50",
                border: "border-yellow-200",
                glow: "shadow-yellow-300/20"
              },
              {
                icon: <ShieldCheck className="text-emerald-500" size={40} />,
                title: "Sécurisé",
                desc: "Vos données sont chiffrées et protégées sur nos VPS.",
                gradient: "from-emerald-50 to-teal-50",
                border: "border-emerald-200",
                glow: "shadow-emerald-300/20"
              },
              {
                icon: <ReceiptText className="text-cyan-500" size={40} />,
                title: "PDF Pro",
                desc: "Générez des PDF élégants prêts à être envoyés.",
                gradient: "from-cyan-50 to-blue-50",
                border: "border-cyan-200",
                glow: "shadow-cyan-300/20"
              },
            ].map((f, i) => (
              <div
                key={i}
                className={`flex flex-col items-center gap-4 p-10 bg-gradient-to-br ${f.gradient} rounded-3xl border-2 ${f.border} hover:scale-105 transition-all duration-300 shadow-xl ${f.glow} hover:shadow-2xl group`}
              >
                <div className="p-5 bg-white rounded-2xl mb-2 group-hover:scale-110 transition-transform duration-300 border border-gray-100 shadow-sm">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{f.title}</h3>
                <p className="text-slate-600 text-base leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-200 via-pink-200 to-cyan-200" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-300 to-pink-300 rounded-full blur-3xl opacity-50" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-black text-slate-900 mb-6">
            Prêt à révolutionner votre facturation ?
          </h2>
          <p className="text-slate-600 text-lg mb-10 max-w-2xl mx-auto">
            Rejoignez des centaines de freelances qui ont déjà simplifié leur vie
          </p>
          <Button 
            size="lg" 
            className="h-16 px-12 text-xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-2xl shadow-pink-400/50 hover:shadow-pink-400/70 hover:scale-110 transition-all duration-300"
          >
            Commencer gratuitement
            <Sparkles className="ml-2" size={24} />
          </Button>
        </div>
      </section>
    </div>
  );
}