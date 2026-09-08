import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, BookOpen } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-form-schema";
import { formatName, formatPhone } from "@/lib/masks";

export function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      mensagem: "",
      lgpd: false,
    },
  });

  const onSubmit = (_data: ContactFormValues) => {
    toast({
      title: "Mensagem registrada com sucesso",
      description: "Nossa equipe entrará em contato em breve.",
    });
    form.reset();
  };

  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary mb-4">
              Entre em Contato
            </h2>
            <div className="w-20 h-1 bg-accent mb-8" />
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Solicite um orçamento ou agende uma reunião técnica. Nossa equipe está pronta para
              entender as necessidades do seu projeto.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-background border border-border rounded-sm flex items-center justify-center mr-4 shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Endereço</h4>
                  <p className="text-muted-foreground text-sm">
                    Rua 51, Quadra 44, Nº 10, Conjunto Vinhais
                    <br />
                    São Luís - MA, 65074-480
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-background border border-border rounded-sm flex items-center justify-center mr-4 shrink-0">
                  <SiWhatsapp className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Telefone / WhatsApp</h4>
                  <p className="text-muted-foreground text-sm">
                    (98) 99621-7642
                    <br />
                    (98) 98844-1250
                  </p>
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
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="nome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Seu nome completo"
                            autoComplete="name"
                            maxLength={120}
                            {...field}
                            onChange={(event) => field.onChange(formatName(event.target.value))}
                            data-testid="input-nome"
                          />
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
                          <Input
                            type="email"
                            placeholder="seu@email.com"
                            autoComplete="email"
                            inputMode="email"
                            maxLength={254}
                            {...field}
                            onBlur={(event) => field.onChange(event.target.value.trim())}
                            data-testid="input-email"
                          />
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
                          <Input
                            placeholder="(98) 99999-9999"
                            autoComplete="tel"
                            inputMode="numeric"
                            maxLength={15}
                            {...field}
                            onChange={(event) => field.onChange(formatPhone(event.target.value))}
                            data-testid="input-telefone"
                          />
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
                        <Select onValueChange={field.onChange} value={field.value}>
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
                          maxLength={1000}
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
                          Concordo com a coleta e tratamento dos meus dados para fins de contato
                          comercial, conforme a Lei Geral de Proteção de Dados (LGPD).
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />

                <div className="flex justify-center">
                  <Button
                    type="submit"
                    className="inline-flex w-auto bg-secondary hover:bg-secondary/90 text-white font-bold h-10 px-12 py-2.5 text-sm rounded-sm"
                    data-testid="button-submit-contact"
                  >
                    Enviar Mensagem
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
