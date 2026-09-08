import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const TEAM = [
  {
    name: "Carlos Eduardo",
    role: "Engenheiro Civil",
    spec: "Estruturas e Infraestrutura",
    bio: "Especialista em projetos complexos e laudos periciais.",
    img: "/assets/team-1.png",
  },
  {
    name: "Marina Silva",
    role: "Engenheira Ambiental",
    spec: "Licenciamento",
    bio: "Atuação destacada em processos ambientais e sustentabilidade.",
    img: "/assets/team-2.png",
  },
  {
    name: "Roberto Alves",
    role: "Topógrafo",
    spec: "Georreferenciamento",
    bio: "Mais de 15 anos de experiência em campo e coleta de dados.",
    img: "/assets/team-3.png",
  },
  {
    name: "Ana Beatriz",
    role: "Geógrafa",
    spec: "SIG e Análise Espacial",
    bio: "Processamento de dados e elaboração de mapas temáticos.",
    img: "/assets/team-1.png",
  },
  {
    name: "João Pedro",
    role: "Piloto de Drone",
    spec: "Aerofotogrametria",
    bio: "Operador certificado para levantamentos aéreos de precisão.",
    img: "/assets/team-2.png",
  },
  {
    name: "Fernanda Lima",
    role: "Analista de Geotecnologia",
    spec: "Processamento de Imagens",
    bio: "Foco em extração de informações de sensores remotos.",
    img: "/assets/team-3.png",
  },
];

export function Team() {
  return (
    <section id="equipe" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">
            Nossa Equipe Técnica
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Profissionais altamente qualificados e experientes, comprometidos com a excelência.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={member.name}
              className="bg-white rounded-2xl border border-border overflow-hidden group shadow-[0_10px_28px_rgba(0,0,0,0.12)] hover:shadow-[0_18px_44px_rgba(0,0,0,0.2)] transition-shadow"
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold font-display text-primary">{member.name}</h3>
                    <p className="text-secondary font-semibold text-sm">{member.role}</p>
                  </div>
                  <a href="#" className="text-muted-foreground hover:text-[#0A66C2] transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
                <div className="text-xs text-muted-foreground/80 font-mono mb-4 uppercase tracking-wider">
                  {member.spec}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
