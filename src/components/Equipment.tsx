const EQUIPMENT = [
  {
    name: "Drone DJI Phantom",
    use: "Levantamento aerofotogramétrico rápido e preciso",
    img: "/assets/eq-drone.png",
  },
  {
    name: "Receptor GNSS RTK",
    use: "Georreferenciamento e topografia de altíssima precisão",
    img: "/assets/eq-gnss.png",
  },
  {
    name: "Estação Total",
    use: "Medição de ângulos e distâncias para engenharia",
    img: "/assets/eq-station.png",
  },
  {
    name: "Nível Eletrônico",
    use: "Nivelamento geométrico de alta acurácia",
    img: "/assets/eq-drone.png",
  },
  {
    name: "Software ArcGIS",
    use: "Processamento e análise de dados geográficos",
    img: "/assets/eq-gnss.png",
  },
  {
    name: "AutoCAD Civil 3D",
    use: "Elaboração de projetos de infraestrutura",
    img: "/assets/eq-station.png",
  },
  {
    name: "Veículo 4x4",
    use: "Apoio logístico em terrenos de difícil acesso",
    img: "/assets/eq-drone.png",
  },
  {
    name: "Kit Planialtimétrico",
    use: "Acessórios completos para levantamento topográfico",
    img: "/assets/eq-gnss.png",
  },
];

export function Equipment() {
  return (
    <section id="equipamentos" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
            Equipamentos Tecnológicos
          </h2>
          <div className="w-20 h-1 bg-accent mb-6" />
          <p className="text-white/80 max-w-2xl text-lg">
            Investimos em tecnologia de ponta para garantir a precisão milimétrica em todos os
            nossos levantamentos e projetos.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {EQUIPMENT.map((eq) => (
            <div
              key={eq.name}
              className="bg-white/5 border border-white/10 p-6 rounded-sm hover:bg-white/10 transition-colors group"
            >
              <div className="w-16 h-16 rounded-full bg-white/10 mb-4 overflow-hidden p-2">
                <img
                  src={eq.img}
                  alt={eq.name}
                  className="w-full h-full object-contain mix-blend-screen opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="font-bold text-white mb-2">{eq.name}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{eq.use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
