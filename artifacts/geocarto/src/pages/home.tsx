import { useEffect, useState, useCallback } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { 
  Map, Leaf, MapPin, Navigation, Building2, Trees, HardHat, BookOpen, 
  Briefcase, Menu, X, Target, Eye, Award, ChevronRight,
  Monitor, Compass, ShieldCheck, Microscope, Database, Globe,
  CheckCircle, Plus, Crosshair, Linkedin
} from "lucide-react";
import { SiWhatsapp, SiFacebook, SiInstagram } from "react-icons/si";
import useEmblaCarousel from "embla-carousel-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Forms schema
const contactFormSchema = z.object({
  nome: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  telefone: z.string().min(10, "Telefone inválido"),
  servico: z.string({ required_error: "Selecione um serviço" }),
  mensagem: z.string().min(10, "Mensagem muito curta"),
  lgpd: z.boolean().refine(val => val === true, "Você precisa aceitar os termos de privacidade")
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const [emblaRef] = useEmblaCarousel({ loop: true, dragFree: true });

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      mensagem: "",
      lgpd: false,
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    toast({
      title: "Mensagem registrada com sucesso",
      description: "Nossa equipe entrará em contato em breve.",
    });
    form.reset();
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Projects State
  const [activeTab, setActiveTab] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    { title: "Mapeamento Aéreo Urbano", location: "São Luís - MA", category: "Drone", img: "/src/assets/project-drone.png", desc: "Levantamento aerofotogramétrico de alta precisão para cadastro multifinalitário urbano." },
    { title: "Regularização de Loteamento", location: "Paço do Lumiar - MA", category: "Regularização", img: "/src/assets/project-urban.png", desc: "Projeto completo de regularização fundiária urbana, com topografia e processos legais." },
    { title: "EIA/RIMA Industrial", location: "Bacabeira - MA", category: "Meio Ambiente", img: "/src/assets/project-env.png", desc: "Estudo de Impacto Ambiental para implantação de complexo industrial na região metropolitana." },
    { title: "Topografia Planialtimétrica", location: "São José de Ribamar - MA", category: "Topografia", img: "/src/assets/project-drone.png", desc: "Levantamento topográfico para projetos de infraestrutura viária." },
    { title: "Projeto Estrutural", location: "São Luís - MA", category: "Engenharia", img: "/src/assets/project-urban.png", desc: "Projeto estrutural e fundações para edifício comercial de múltiplos pavimentos." },
    { title: "Cadastro Ambiental Rural", location: "Balsas - MA", category: "Meio Ambiente", img: "/src/assets/project-env.png", desc: "Inscrição e retificação de CAR para grandes propriedades rurais." },
  ];

  const filteredProjects = activeTab === "Todos" ? projects : projects.filter(p => p.category === activeTab);

  const team = [
    { name: "Carlos Eduardo", role: "Engenheiro Civil", spec: "Estruturas e Infraestrutura", bio: "Especialista em projetos complexos e laudos periciais.", img: "/src/assets/team-1.png" },
    { name: "Marina Silva", role: "Engenheira Ambiental", spec: "Licenciamento", bio: "Atuação destacada em processos ambientais e sustentabilidade.", img: "/src/assets/team-2.png" },
    { name: "Roberto Alves", role: "Topógrafo", spec: "Georreferenciamento", bio: "Mais de 15 anos de experiência em campo e coleta de dados.", img: "/src/assets/team-3.png" },
    { name: "Ana Beatriz", role: "Geógrafa", spec: "SIG e Análise Espacial", bio: "Processamento de dados e elaboração de mapas temáticos.", img: "/src/assets/team-1.png" }, // Reusing images since we lack all 6 generated
    { name: "João Pedro", role: "Piloto de Drone", spec: "Aerofotogrametria", bio: "Operador certificado para levantamentos aéreos de precisão.", img: "/src/assets/team-2.png" },
    { name: "Fernanda Lima", role: "Analista de Geotecnologia", spec: "Processamento de Imagens", bio: "Foco em extração de informações de sensores remotos.", img: "/src/assets/team-3.png" },
  ];

  const equipment = [
    { name: "Drone DJI Phantom", use: "Levantamento aerofotogramétrico rápido e preciso", img: "/src/assets/eq-drone.png" },
    { name: "Receptor GNSS RTK", use: "Georreferenciamento e topografia de altíssima precisão", img: "/src/assets/eq-gnss.png" },
    { name: "Estação Total", use: "Medição de ângulos e distâncias para engenharia", img: "/src/assets/eq-station.png" },
    { name: "Nível Eletrônico", use: "Nivelamento geométrico de alta acurácia", img: "/src/assets/eq-drone.png" },
    { name: "Software ArcGIS", use: "Processamento e análise de dados geográficos", img: "/src/assets/eq-gnss.png" },
    { name: "AutoCAD Civil 3D", use: "Elaboração de projetos de infraestrutura", img: "/src/assets/eq-station.png" },
    { name: "Veículo 4x4", use: "Apoio logístico em terrenos de difícil acesso", img: "/src/assets/eq-drone.png" },
    { name: "Kit Planialtimétrico", use: "Acessórios completos para levantamento topográfico", img: "/src/assets/eq-gnss.png" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-primary shadow-lg py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex flex-col cursor-pointer" onClick={() => scrollToSection("inicio")} data-testid="logo-link">
            <span className="text-2xl font-bold font-display tracking-wider text-white">GEOCARTO</span>
            <span className="text-[0.65rem] tracking-[0.3em] text-accent font-semibold uppercase">ENGENHARIA</span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Início", "Sobre", "Serviços", "Projetos", "Equipe", "Equipamentos", "Parceiros", "Contato"].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-sm font-medium text-white/90 hover:text-accent transition-colors"
                data-testid={`nav-link-${item}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection("contato")}
              className="bg-accent hover:bg-accent/90 text-primary-foreground font-semibold px-6 py-2.5 rounded-sm transition-all"
              data-testid="nav-cta-button"
            >
              Solicitar Orçamento
            </button>
          </nav>

          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-toggle">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-primary flex flex-col items-center py-6 gap-6 shadow-xl border-t border-white/10">
            {["Início", "Sobre", "Serviços", "Projetos", "Equipe", "Equipamentos", "Parceiros", "Contato"].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="text-base font-medium text-white hover:text-accent transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10" />
          <img 
            src="/src/assets/hero.png" 
            alt="Aerial landscape" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-20 mx-auto px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
              Soluções inteligentes em <span className="text-accent">engenharia, geotecnologia</span> e meio ambiente
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              Regularização fundiária, topografia, drones, licenciamento ambiental, projetos e soluções técnicas para transformar dados territoriais em decisões seguras.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection("contato")}
                className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold px-8 py-4 rounded-sm transition-all shadow-lg"
                data-testid="hero-cta-primary"
              >
                Solicitar Orçamento
              </button>
              <button 
                onClick={() => scrollToSection("servicos")}
                className="bg-transparent border border-white hover:bg-white/10 text-white font-bold px-8 py-4 rounded-sm transition-all"
                data-testid="hero-cta-secondary"
              >
                Conheça nossos Serviços
              </button>
            </div>
            
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/20 pt-8">
              {["Projetos Técnicos", "Tecnologia de Precisão", "Atendimento Especializado", "Experiência em Campo"].map((badge, i) => (
                <div key={i} className="flex items-center text-white/80 text-sm font-medium">
                  <ShieldCheck className="w-4 h-4 text-accent mr-2" />
                  {badge}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-6">Nossa Instituição</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A Geocarto Engenharia é uma empresa especializada em precisão territorial. Atuamos onde o dado encontra a natureza, fornecendo segurança técnica para municípios, empresas e proprietários rurais através de engenharia rigorosa e tecnologia de ponta.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Missão", desc: "Fornecer inteligência geoespacial e soluções de engenharia com precisão absoluta, garantindo segurança jurídica e ambiental." },
              { icon: Eye, title: "Visão", desc: "Ser a principal referência técnica em regularização e geotecnologia no Brasil, reconhecida pelo rigor de nossos dados." },
              { icon: Award, title: "Valores", desc: "Rigor técnico, ética profissional, inovação contínua, responsabilidade socioambiental e compromisso com o resultado." }
            ].map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                key={i} 
                className="bg-background border border-border p-8 rounded-sm hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="text-secondary w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-display text-primary mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">Nossos Serviços</h2>
            <div className="w-20 h-1 bg-accent mb-6" />
            <p className="text-muted-foreground max-w-2xl text-lg">
              Soluções completas e integradas para gestão territorial e ambiental.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Map, title: "Regularização Fundiária", desc: "Assessoria completa para certificação e regularização de imóveis rurais e urbanos." },
              { icon: Leaf, title: "Licenciamento Ambiental", desc: "Estudos, relatórios e processos para obtenção de licenças junto aos órgãos ambientais." },
              { icon: Navigation, title: "Levantamento com Drone", desc: "Aerofotogrametria de alta precisão para geração de ortomosaicos e modelos 3D." },
              { icon: MapPin, title: "Topografia e Geotecnia", desc: "Levantamentos planialtimétricos, locação de obras e demarcação de terras." },
              { icon: Database, title: "Geotecnologia e Mapeamento", desc: "Sistemas de Informação Geográfica e análise espacial de dados." },
              { icon: Building2, title: "Projetos de Engenharia", desc: "Projetos civis, infraestrutura, loteamentos e cálculos estruturais." },
              { icon: Trees, title: "Meio Ambiente", desc: "Recuperação de áreas degradadas, supressão vegetal e inventário florestal." },
              { icon: HardHat, title: "Estruturas e Obras", desc: "Acompanhamento, fiscalização e execução de obras de engenharia." },
              { icon: BookOpen, title: "Treinamentos Técnicos", desc: "Capacitação em geotecnologias, operação de drones e topografia." },
              { icon: Briefcase, title: "Consultoria Técnica", desc: "Pareceres, laudos periciais e assessoria técnica especializada." }
            ].map((srv, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                key={i} 
                className="group bg-white border border-border p-8 rounded-sm hover:border-secondary hover:shadow-[0_0_15px_rgba(26,92,56,0.1)] transition-all cursor-pointer flex flex-col h-full"
                data-testid={`service-card-${i}`}
              >
                <srv.icon className="text-secondary w-10 h-10 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold font-display text-primary mb-3">{srv.title}</h3>
                <p className="text-muted-foreground mb-6 flex-grow">{srv.desc}</p>
                <div className="flex items-center text-secondary font-semibold group-hover:text-primary transition-colors mt-auto">
                  Saiba mais <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projetos */}
      <section id="projetos" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">Projetos Realizados</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-8" />
            
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
              {["Todos", "Topografia", "Drone", "Meio Ambiente", "Regularização", "Engenharia"].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                    activeTab === tab 
                      ? "bg-primary text-white border-primary" 
                      : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary"
                  }`}
                  data-testid={`project-tab-${tab}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={proj.title}
                className="group relative overflow-hidden rounded-sm cursor-pointer border border-border"
                onClick={() => setSelectedProject(proj)}
                data-testid={`project-card-${i}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={proj.img} alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block px-2 py-1 bg-accent/90 text-primary-foreground text-xs font-bold rounded-sm mb-3">
                    {proj.category}
                  </span>
                  <h3 className="text-xl font-bold font-display mb-1">{proj.title}</h3>
                  <div className="flex items-center text-white/80 text-sm mb-3">
                    <MapPin className="w-3 h-3 mr-1" /> {proj.location}
                  </div>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 line-clamp-2">
                    {proj.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-background">
            {selectedProject && (
              <>
                <div className="aspect-[16/9] w-full relative">
                  <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent text-primary-foreground text-xs font-bold rounded-sm shadow-md">
                      {selectedProject.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold font-display text-primary">{selectedProject.title}</DialogTitle>
                    <DialogDescription className="flex items-center text-muted-foreground mt-2">
                      <MapPin className="w-4 h-4 mr-1" /> {selectedProject.location}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-4 text-foreground leading-relaxed">
                    <p>{selectedProject.desc}</p>
                    <p className="mt-4">Projeto executado com rigor técnico, utilizando equipamentos de alta precisão e metodologias validadas para garantir a máxima qualidade dos dados coletados.</p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border flex justify-end">
                    <Button onClick={() => setSelectedProject(null)} variant="outline">Fechar</Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </section>

      {/* Equipe */}
      <section id="equipe" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">Nossa Equipe Técnica</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Profissionais altamente qualificados e experientes, comprometidos com a excelência.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-white rounded-sm border border-border overflow-hidden group"
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold font-display text-primary">{member.name}</h3>
                      <p className="text-secondary font-semibold text-sm">{member.role}</p>
                    </div>
                    <a href="#" className="text-muted-foreground hover:text-[#0A66C2] transition-colors">
                      <Linkedin size={20} />
                    </a>
                  </div>
                  <div className="text-xs text-muted-foreground/80 font-mono mb-4 uppercase tracking-wider">{member.spec}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipamentos */}
      <section id="equipamentos" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">Equipamentos Tecnológicos</h2>
            <div className="w-20 h-1 bg-accent mb-6" />
            <p className="text-white/80 max-w-2xl text-lg">
              Investimos em tecnologia de ponta para garantir a precisão milimétrica em todos os nossos levantamentos e projetos.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {equipment.map((eq, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-sm hover:bg-white/10 transition-colors group">
                <div className="w-16 h-16 rounded-full bg-white/10 mb-4 overflow-hidden p-2">
                  <img src={eq.img} alt={eq.name} className="w-full h-full object-contain mix-blend-screen opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-bold text-white mb-2">{eq.name}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{eq.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section id="parceiros" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-center text-xl font-bold font-display text-muted-foreground mb-12">
            Empresas e instituições que confiam em nosso trabalho
          </h2>
          
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {["INCRA", "IBAMA", "SEMATUR", "CAR-MA", "CREA-MA", "Prefeitura Municipal", "Empresa Alpha", "Engetec"].map((partner, i) => (
                <div key={i} className="flex-[0_0_50%] md:flex-[0_0_25%] lg:flex-[0_0_16.666%] min-w-0 flex items-center justify-center p-4 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300">
                  <div className="font-display font-bold text-xl text-primary/80">{partner}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-6">Por que escolher a Geocarto?</h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Nossa metodologia de trabalho é fundamentada na precisão dos dados e na segurança técnica de cada projeto entregue.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold font-display text-secondary mb-2">15+</div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">Anos de Experiência</div>
                </div>
                <div>
                  <div className="text-4xl font-bold font-display text-secondary mb-2">500+</div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">Projetos Realizados</div>
                </div>
                <div>
                  <div className="text-4xl font-bold font-display text-secondary mb-2">200+</div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">Clientes Atendidos</div>
                </div>
                <div>
                  <div className="text-4xl font-bold font-display text-secondary mb-2">1M+</div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">Hectares Mapeados</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Compass, text: "Precisão Milimétrica" },
                { icon: ShieldCheck, text: "Segurança Jurídica" },
                { icon: Monitor, text: "Tecnologia Atualizada" },
                { icon: Crosshair, text: "Foco no Resultado" },
                { icon: Globe, text: "Atuação Nacional" },
                { icon: Microscope, text: "Rigor Metodológico" }
              ].map((item, i) => (
                <div key={i} className="flex items-center p-4 bg-white border border-border rounded-sm shadow-sm">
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

      {/* Contato */}
      <section id="contato" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            
            <div className="lg:col-span-2">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">Entre em Contato</h2>
              <div className="w-20 h-1 bg-accent mb-8" />
              <p className="text-muted-foreground mb-10 leading-relaxed">
                Solicite um orçamento ou agende uma reunião técnica. Nossa equipe está pronta para entender as necessidades do seu projeto.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-background border border-border rounded-sm flex items-center justify-center mr-4 shrink-0">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Endereço</h4>
                    <p className="text-muted-foreground text-sm">Rua 51, Quadra 44, Nº 10, Conjunto Vinhais<br/>São Luís - MA, 65074-480</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-background border border-border rounded-sm flex items-center justify-center mr-4 shrink-0">
                    <SiWhatsapp className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Telefone / WhatsApp</h4>
                    <p className="text-muted-foreground text-sm">(98) 99621-7642<br/>(98) 98844-1250</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-background border border-border rounded-sm flex items-center justify-center mr-4 shrink-0">
                    <BookOpen className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">E-mail</h4>
                    <p className="text-muted-foreground text-sm">contato@geocartoengenharia.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-3 bg-background p-8 md:p-10 rounded-sm border border-border shadow-sm">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="nome"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome Completo</FormLabel>
                          <FormControl>
                            <Input placeholder="Seu nome" {...field} data-testid="input-nome" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>E-mail</FormLabel>
                          <FormControl>
                            <Input placeholder="seu@email.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="telefone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefone / WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} data-testid="input-telefone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="servico"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Serviço de Interesse</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-servico">
                                <SelectValue placeholder="Selecione um serviço" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="regularizacao">Regularização Fundiária</SelectItem>
                              <SelectItem value="licenciamento">Licenciamento Ambiental</SelectItem>
                              <SelectItem value="drone">Levantamento com Drone</SelectItem>
                              <SelectItem value="topografia">Topografia</SelectItem>
                              <SelectItem value="engenharia">Projetos de Engenharia</SelectItem>
                              <SelectItem value="outro">Outro / Dúvida Geral</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="mensagem"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mensagem</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Descreva brevemente sua necessidade ou projeto..." 
                            className="min-h-[120px]"
                            {...field} 
                            data-testid="input-mensagem"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="lgpd"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-4 bg-muted/50 border border-border">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            data-testid="checkbox-lgpd"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-normal text-muted-foreground cursor-pointer">
                            Concordo com a coleta e tratamento dos meus dados para fins de contato comercial, conforme a Lei Geral de Proteção de Dados (LGPD).
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12 rounded-sm" data-testid="button-submit-contact">
                    Enviar Mensagem
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary pt-20 pb-8 text-primary-foreground border-t-[6px] border-secondary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="flex flex-col mb-6 cursor-pointer" onClick={() => scrollToSection("inicio")}>
                <span className="text-2xl font-bold font-display tracking-wider text-white">GEOCARTO</span>
                <span className="text-[0.65rem] tracking-[0.3em] text-accent font-semibold uppercase">ENGENHARIA</span>
              </div>
              <p className="text-white/70 mb-6">
                Precisão, tecnologia e responsabilidade em soluções territoriais e ambientais.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <SiFacebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <SiInstagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold font-display mb-6">Links Rápidos</h4>
              <ul className="space-y-3 text-white/70">
                <li><button onClick={() => scrollToSection("inicio")} className="hover:text-accent transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection("sobre")} className="hover:text-accent transition-colors">Sobre Nós</button></li>
                <li><button onClick={() => scrollToSection("servicos")} className="hover:text-accent transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollToSection("projetos")} className="hover:text-accent transition-colors">Projetos</button></li>
                <li><button onClick={() => scrollToSection("equipe")} className="hover:text-accent transition-colors">Equipe</button></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="text-lg font-bold font-display mb-6">Contato</h4>
              <ul className="space-y-4 text-white/70">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                  <span>Rua 51, Quadra 44, Nº 10, Conjunto Vinhais<br/>São Luís - MA, 65074-480</span>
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

      {/* Floating WhatsApp */}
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
    </div>
  );
}