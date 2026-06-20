import * as z from "zod";
import { isValidBrazilianPhone, isValidFullName } from "@/lib/masks";

export const contactFormSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório")
    .max(120, "Nome muito longo")
    .refine((value) => /^[a-zA-ZÀ-ÿ\s']+$/.test(value), {
      message: "Nome deve conter apenas letras",
    })
    .refine(isValidFullName, {
      message: "Informe nome e sobrenome completos",
    }),
  email: z
    .string()
    .trim()
    .min(1, "E-mail é obrigatório")
    .email("E-mail inválido")
    .max(254, "E-mail muito longo"),
  telefone: z
    .string()
    .min(1, "Telefone é obrigatório")
    .refine(isValidBrazilianPhone, {
      message: "Informe um telefone válido: (XX) XXXXX-XXXX",
    }),
  servico: z.string({ required_error: "Selecione um serviço" }).min(1, "Selecione um serviço"),
  mensagem: z
    .string()
    .trim()
    .min(10, "Mensagem deve ter pelo menos 10 caracteres")
    .max(1000, "Mensagem muito longa (máximo 1000 caracteres)"),
  lgpd: z.boolean().refine((value) => value === true, {
    message: "Você precisa aceitar os termos de privacidade",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
