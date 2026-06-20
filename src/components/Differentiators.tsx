import { Compass, ShieldCheck, Monitor, Crosshair, Globe, Microscope } from "lucide-react";

const DIFFERENTIALS = [
  { icon: Compass, text: "Precisão Milimétrica" },
  { icon: ShieldCheck, text: "Segurança Jurídica" },
  { icon: Monitor, text: "Tecnologia Atualizada" },
  { icon: Crosshair, text: "Foco no Resultado" },
  { icon: Globe, text: "Atuação Nacional" },
  { icon: Microscope, text: "Rigor Metodológico" },
];

const STATS = [
  { value: "15+", label: "Anos de Experiência" },
  { value: "500+", label: "Projetos Realizados" },
  { value: "200+", label: "Clientes Atendidos" },
  { value: "1M+", label: "Hectares Mapeados" },
];

export function Differentiators() {
  return (
    <section id="diferenciais" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-6">
              Por que escolher a Geocarto?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Nossa metodologia de trabalho é fundamentada na precisão dos dados e na segurança
              técnica de cada projeto entregue.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-bold font-display text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.text}
                className="flex items-center p-4 bg-white border border-border rounded-sm shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mr-4 shrink-0">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-semibold text-primary text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
