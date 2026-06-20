export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

export function normalizeSectionId(label: string): string {
  return label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
