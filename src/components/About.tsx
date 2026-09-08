import { motion } from "framer-motion";
import { Target, Eye, Award } from "lucide-react";

const VALUES = [
  {
    icon: Target,
    title: "Missão",
    desc: "Fornecer inteligência geoespacial e soluções de engenharia com precisão absoluta, garantindo segurança jurídica e ambiental.",
  },
  {
    icon: Eye,
    title: "Visão",
    desc: "Ser a principal referência técnica em regularização e geotecnologia no Brasil, reconhecida pelo rigor de nossos dados.",
  },
  {
    icon: Award,
    title: "Valores",
    desc: "Rigor técnico, ética profissional, inovação contínua, responsabilidade socioambiental e compromisso com o resultado.",
  },
];

export function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-6">
            Nossa Instituição
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A Geocarto Engenharia é uma empresa especializada em precisão territorial. Atuamos onde
            o dado encontra a natureza, fornecendo segurança técnica para municípios, empresas e
            proprietários rurais através de engenharia rigorosa e tecnologia de ponta.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {VALUES.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              key={item.title}
              className="bg-primary/5 border border-primary/15 p-8 rounded-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <item.icon className="text-secondary w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-display text-primary mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
