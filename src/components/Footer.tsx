import { MapPin, BookOpen, Linkedin } from "lucide-react";
import { SiWhatsapp, SiFacebook, SiInstagram } from "react-icons/si";
import { scrollToSection } from "@/lib/scroll";

const QUICK_LINKS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre Nós" },
  { id: "servicos", label: "Serviços" },
  { id: "projetos", label: "Projetos" },
  { id: "equipe", label: "Equipe" },
];

export function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-8 text-primary-foreground border-t-[6px] border-secondary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div
              className="flex flex-col mb-6 cursor-pointer"
              onClick={() => scrollToSection("inicio")}
            >
              <span className="text-2xl font-bold font-display tracking-wider text-white">
                GEOCARTO
              </span>
              <span className="text-[0.65rem] tracking-[0.3em] text-accent font-semibold uppercase">
                ENGENHARIA
              </span>
            </div>
            <p className="text-white/70 mb-6">
              Precisão, tecnologia e responsabilidade em soluções territoriais e ambientais.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"
              >
                <SiFacebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"
              >
                <SiInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold font-display mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-white/70">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-lg font-bold font-display mb-6">Contato</h4>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                <span>
                  Rua 51, Quadra 44, Nº 10, Conjunto Vinhais
                  <br />
                  São Luís - MA, 65074-480
                </span>
              </li>
              <li className="flex items-center">
                <SiWhatsapp className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>(98) 99621-7642 / (98) 98844-1250</span>
              </li>
              <li className="flex items-center">
                <BookOpen className="w-5 h-5 text-accent mr-3 shrink-0" />
                <span>contato@geocartoengenharia.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
          <p>Geocarto Engenharia © 2026. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">CNPJ: 45.775.188/0001-88</p>
        </div>
      </div>
    </footer>
  );
}
