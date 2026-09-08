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
      className={`fixed z-50 transition-all duration-300 bg-primary ${
        isScrolled
          ? `top-3 left-6 right-6 md:left-8 md:right-8 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.28)] ${
              mobileMenuOpen ? "rounded-t-2xl" : "rounded-2xl"
            }`
          : "top-0 left-0 right-0 py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 relative flex items-center justify-between">
        <div
          className="flex items-center cursor-pointer z-10"
          onClick={() => scrollToSection("inicio")}
          data-testid="logo-link"
        >
          <img
            src="/assets/logo.jpeg"
            alt="Geocarto Engenharia"
            className="h-14 md:h-16 w-auto object-contain rounded-sm"
          />
        </div>

        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="cursor-pointer text-sm font-medium text-white/90 hover:text-amber-400 transition-colors"
              data-testid={`nav-link-${item}`}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center z-10">
          <button
            onClick={() => handleNavClick("Contato")}
            className="hidden lg:inline-flex cursor-pointer bg-amber-400 hover:bg-amber-300 text-primary font-semibold px-6 py-2.5 rounded-sm transition-all shadow-[0_4px_14px_rgba(251,191,36,0.45)]"
            data-testid="nav-cta-button"
          >
            Solicitar Orçamento
          </button>
          <button
            className="lg:hidden cursor-pointer text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-primary flex flex-col items-center py-6 gap-6 ${
            isScrolled
              ? "rounded-b-2xl shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
              : "shadow-xl border-t border-white/10"
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="cursor-pointer text-base font-medium text-white hover:text-amber-400 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
