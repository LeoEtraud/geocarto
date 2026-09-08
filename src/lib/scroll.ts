/** Offset for the floating header (top-3 + bar height + breathing room). */
const SECTION_SCROLL_OFFSET = 70;

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY - SECTION_SCROLL_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function normalizeSectionId(label: string): string {
  return label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
