import { SiWhatsapp } from "react-icons/si";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5598996217642?text=Ol%C3%A1%2C+gostaria+de+solicitar+um+or%C3%A7amento+com+a+Geocarto+Engenharia."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:scale-110 transition-transform flex items-center justify-center animate-pulse"
      aria-label="Contato via WhatsApp"
      data-testid="floating-whatsapp"
    >
      <SiWhatsapp size={28} />
    </a>
  );
}
