import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { normalizeSectionId, scrollToSection } from "@/lib/scroll";

const NAV_ITEMS = [
  "Início",
  "Sobre",
  "Serviços",
  "Projetos",
  "Equipe",
  "Equipamentos",
  "Parceiros",
  "Contato",
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item: string) => {
    setMobileMenuOpen(false);
    scrollToSection(normalizeSectionId(item));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-primary shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div
          className="flex flex-col cursor-pointer"
          onClick={() => scrollToSection("inicio")}
          data-testid="logo-link"
        >
          <span className="text-2xl font-bold font-display tracking-wider text-white">
            GEOCARTO
          </span>
          <span className="text-[0.65rem] tracking-[0.3em] text-accent font-semibold uppercase">
            ENGENHARIA
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-sm font-medium text-white/90 hover:text-accent transition-colors"
              data-testid={`nav-link-${item}`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("Contato")}
            className="bg-accent hover:bg-accent/90 text-primary-foreground font-semibold px-6 py-2.5 rounded-sm transition-all"
            data-testid="nav-cta-button"
          >
            Solicitar Orçamento
          </button>
        </nav>

        <button
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-primary flex flex-col items-center py-6 gap-6 shadow-xl border-t border-white/10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-base font-medium text-white hover:text-accent transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
