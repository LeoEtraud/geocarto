import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const BADGES = [
  "Projetos Técnicos",
  "Tecnologia de Precisão",
  "Atendimento Especializado",
  "Experiência em Campo",
];

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10" />
        <img
          src="/assets/hero.png"
          alt="Aerial landscape"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
            Soluções inteligentes em{" "}
            <span className="text-accent">engenharia, geotecnologia</span> e meio ambiente
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            Regularização fundiária, topografia, drones, licenciamento ambiental, projetos e
            soluções técnicas para transformar dados territoriais em decisões seguras.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection("contato")}
              className="bg-amber-400 hover:bg-amber-300 text-primary font-bold px-8 py-4 rounded-sm transition-all shadow-[0_4px_14px_rgba(251,191,36,0.45)]"
              data-testid="hero-cta-primary"
            >
              Solicitar Orçamento
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="bg-transparent border border-white hover:bg-white/10 text-white font-bold px-8 py-4 rounded-sm transition-all"
              data-testid="hero-cta-secondary"
            >
              Conheça nossos Serviços
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/20 pt-8">
            {BADGES.map((badge) => (
              <div key={badge} className="flex items-center text-white/80 text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-accent mr-2" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
