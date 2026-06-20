import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const TABS = ["Todos", "Topografia", "Drone", "Meio Ambiente", "Regularização", "Engenharia"];

const PROJECTS = [
  {
    title: "Mapeamento Aéreo Urbano",
    location: "São Luís - MA",
    category: "Drone",
    img: "/assets/project-drone.png",
    desc: "Levantamento aerofotogramétrico de alta precisão para cadastro multifinalitário urbano.",
  },
  {
    title: "Regularização de Loteamento",
    location: "Paço do Lumiar - MA",
    category: "Regularização",
    img: "/assets/project-urban.png",
    desc: "Projeto completo de regularização fundiária urbana, com topografia e processos legais.",
  },
  {
    title: "EIA/RIMA Industrial",
    location: "Bacabeira - MA",
    category: "Meio Ambiente",
    img: "/assets/project-env.png",
    desc: "Estudo de Impacto Ambiental para implantação de complexo industrial na região metropolitana.",
  },
  {
    title: "Topografia Planialtimétrica",
    location: "São José de Ribamar - MA",
    category: "Topografia",
    img: "/assets/project-drone.png",
    desc: "Levantamento topográfico para projetos de infraestrutura viária.",
  },
  {
    title: "Projeto Estrutural",
    location: "São Luís - MA",
    category: "Engenharia",
    img: "/assets/project-urban.png",
    desc: "Projeto estrutural e fundações para edifício comercial de múltiplos pavimentos.",
  },
  {
    title: "Cadastro Ambiental Rural",
    location: "Balsas - MA",
    category: "Meio Ambiente",
    img: "/assets/project-env.png",
    desc: "Inscrição e retificação de CAR para grandes propriedades rurais.",
  },
];

type Project = (typeof PROJECTS)[number];

export function Projects() {
  const [activeTab, setActiveTab] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeTab === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projetos" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">
            Projetos Realizados
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-8" />

          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  activeTab === tab
                    ? "bg-primary text-white border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
                data-testid={`project-tab-${tab}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, i) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={proj.title}
              className="group relative overflow-hidden rounded-sm cursor-pointer border border-border"
              onClick={() => setSelectedProject(proj)}
              data-testid={`project-card-${i}`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="inline-block px-2 py-1 bg-accent/90 text-primary-foreground text-xs font-bold rounded-sm mb-3">
                  {proj.category}
                </span>
                <h3 className="text-xl font-bold font-display mb-1">{proj.title}</h3>
                <div className="flex items-center text-white/80 text-sm mb-3">
                  <MapPin className="w-3 h-3 mr-1" /> {proj.location}
                </div>
                <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 line-clamp-2">
                  {proj.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-background">
          {selectedProject && (
            <>
              <div className="aspect-[16/9] w-full relative">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-primary-foreground text-xs font-bold rounded-sm shadow-md">
                    {selectedProject.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold font-display text-primary">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="flex items-center text-muted-foreground mt-2">
                    <MapPin className="w-4 h-4 mr-1" /> {selectedProject.location}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-4 text-foreground leading-relaxed">
                  <p>{selectedProject.desc}</p>
                  <p className="mt-4">
                    Projeto executado com rigor técnico, utilizando equipamentos de alta precisão e
                    metodologias validadas para garantir a máxima qualidade dos dados coletados.
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-border flex justify-end">
                  <Button onClick={() => setSelectedProject(null)} variant="outline">
                    Fechar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
