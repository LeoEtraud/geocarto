import useEmblaCarousel from "embla-carousel-react";

const PARTNERS = [
  "INCRA",
  "IBAMA",
  "SEMATUR",
  "CAR-MA",
  "CREA-MA",
  "Prefeitura Municipal",
  "Empresa Alpha",
  "Engetec",
];

export function Partners() {
  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true });

  return (
    <section id="parceiros" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-center text-xl font-bold font-display text-muted-foreground mb-12">
          Empresas e instituições que confiam em nosso trabalho
        </h2>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex-[0_0_50%] md:flex-[0_0_25%] lg:flex-[0_0_16.666%] min-w-0 flex items-center justify-center p-4 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <div className="font-display font-bold text-xl text-primary/80">{partner}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
