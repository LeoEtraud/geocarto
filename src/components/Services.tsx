import { motion } from "framer-motion";
import {
  Map,
  Leaf,
  MapPin,
  Navigation,
  Building2,
  Trees,
  HardHat,
  BookOpen,
  Briefcase,
  Database,
  ChevronRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Map,
    title: "Regularização Fundiária",
    desc: "Assessoria completa para certificação e regularização de imóveis rurais e urbanos.",
  },
  {
    icon: Leaf,
    title: "Licenciamento Ambiental",
    desc: "Estudos, relatórios e processos para obtenção de licenças junto aos órgãos ambientais.",
  },
  {
    icon: Navigation,
    title: "Levantamento com Drone",
    desc: "Aerofotogrametria de alta precisão para geração de ortomosaicos e modelos 3D.",
  },
  {
    icon: MapPin,
    title: "Topografia e Geotecnia",
    desc: "Levantamentos planialtimétricos, locação de obras e demarcação de terras.",
  },
  {
    icon: Database,
    title: "Geotecnologia e Mapeamento",
    desc: "Sistemas de Informação Geográfica e análise espacial de dados.",
  },
  {
    icon: Building2,
    title: "Projetos de Engenharia",
    desc: "Projetos civis, infraestrutura, loteamentos e cálculos estruturais.",
  },
  {
    icon: Trees,
    title: "Meio Ambiente",
    desc: "Recuperação de áreas degradadas, supressão vegetal e inventário florestal.",
  },
  {
    icon: HardHat,
    title: "Estruturas e Obras",
    desc: "Acompanhamento, fiscalização e execução de obras de engenharia.",
  },
  {
    icon: BookOpen,
    title: "Treinamentos Técnicos",
    desc: "Capacitação em geotecnologias, operação de drones e topografia.",
  },
  {
    icon: Briefcase,
    title: "Consultoria Técnica",
    desc: "Pareceres, laudos periciais e assessoria técnica especializada.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">
            Nossos Serviços
          </h2>
          <div className="w-20 h-1 bg-accent mb-6" />
          <p className="text-muted-foreground max-w-2xl text-lg">
            Soluções completas e integradas para gestão territorial e ambiental.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              key={srv.title}
              className="group bg-white border border-border p-8 rounded-sm hover:border-secondary hover:shadow-[0_0_15px_rgba(26,92,56,0.1)] transition-all cursor-pointer flex flex-col h-full"
              data-testid={`service-card-${i}`}
            >
              <srv.icon className="text-secondary w-10 h-10 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold font-display text-primary mb-3">{srv.title}</h3>
              <p className="text-muted-foreground mb-6 flex-grow">{srv.desc}</p>
              <div className="flex items-center text-secondary font-semibold group-hover:text-primary transition-colors mt-auto">
                Saiba mais <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
