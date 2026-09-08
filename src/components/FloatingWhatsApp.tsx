import { SiWhatsapp } from "react-icons/si";

export function FloatingWhatsApp() {
  return (
    <div className="group fixed bottom-6 right-6 z-50">
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
      >
        Fale comigo no WhatsApp
        <span
          aria-hidden
          className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-neutral-900"
        />
      </span>
      <a
        href="https://wa.me/5598996217642?text=Ol%C3%A1%2C+gostaria+de+solicitar+um+or%C3%A7amento+com+a+Geocarto+Engenharia."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] hover:bg-[#1ebe5d] text-white p-4 rounded-full shadow-[0_8px_24px_rgba(37,211,102,0.55)] hover:scale-110 transition-transform flex items-center justify-center animate-pulse"
        aria-label="Fale comigo no WhatsApp"
        data-testid="floating-whatsapp"
      >
        <SiWhatsapp size={28} />
      </a>
    </div>
  );
}
