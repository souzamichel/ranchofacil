import { z } from "zod";

// Número fictício para demonstração do protótipo.
// Em produção, substitua pelo número dedicado do WhatsApp Business.
export const WHATSAPP_BUSINESS_NUMBER = "5545988887777";
export const REMINDER_DELAY_DAYS = 25;

export const planSchema = z.enum(["free", "pro"]);
export const kitSchema = z.enum(["couple", "small_family", "large_family", "custom"]);
export const quoteStatusSchema = z.enum([
  "Novo Lead",
  "Em Cotação",
  "Orçamento Enviado",
  "Fechado",
  "Cancelado",
]);
export const deliveryStatusSchema = z.enum(["Agendada", "Em Rota", "Entregue"]);

export type Plan = z.infer<typeof planSchema>;
export type Kit = z.infer<typeof kitSchema>;
export type QuoteStatus = z.infer<typeof quoteStatusSchema>;
export type DeliveryStatus = z.infer<typeof deliveryStatusSchema>;

export const quoteItemSchema = z.object({
  productName: z.string().trim().min(1, "Informe o produto.").max(100),
  quantity: z.number().finite().positive("Use uma quantidade maior que zero.").max(9999),
  unit: z.string().trim().min(1).max(12),
  notes: z.string().trim().max(240).optional(),
});

export const quoteSubmissionSchema = z
  .object({
    customerName: z.string().trim().min(3, "Informe seu nome completo.").max(120),
    whatsapp: z
      .string()
      .trim()
      .transform((value) => value.replace(/\D/g, ""))
      .refine((value) => value.length >= 10 && value.length <= 13, "Informe um WhatsApp com DDD."),
    neighborhood: z.string().trim().min(2, "Informe seu bairro.").max(100),
    plan: planSchema,
    kit: kitSchema,
    isRecurring: z.boolean(),
    whatsappConsent: z.boolean(),
    items: z.array(quoteItemSchema).min(1, "Adicione pelo menos um item.").max(80),
    trap: z.string().max(200).optional(),
  })
  .refine((data) => !data.isRecurring || data.plan === "pro", {
    message: "A lista recorrente faz parte do Plano Pro.",
    path: ["plan"],
  })
  .refine((data) => !data.isRecurring || data.whatsappConsent, {
    message: "Autorize os lembretes para ativar a lista recorrente.",
    path: ["whatsappConsent"],
  });

export type QuoteSubmission = z.output<typeof quoteSubmissionSchema>;
export type EditableItem = z.infer<typeof quoteItemSchema> & { id: string };

export const planLabels: Record<Plan, string> = { free: "Grátis", pro: "Pro" };
export const kitLabels: Record<Kit, string> = {
  couple: "Casal",
  small_family: "Família Pequena",
  large_family: "Família Grande",
  custom: "Lista Personalizada",
};

const kitProducts: Record<Exclude<Kit, "custom">, Array<Omit<EditableItem, "id">>> = {
  couple: [
    { productName: "Arroz", quantity: 3, unit: "kg", notes: "" },
    { productName: "Feijão", quantity: 2, unit: "kg", notes: "" },
    { productName: "Óleo", quantity: 1, unit: "L", notes: "" },
    { productName: "Café", quantity: 500, unit: "g", notes: "" },
    { productName: "Leite", quantity: 4, unit: "L", notes: "" },
    { productName: "Macarrão", quantity: 2, unit: "pct", notes: "" },
    { productName: "Detergente", quantity: 2, unit: "un", notes: "" },
    { productName: "Sabão em pó", quantity: 1, unit: "un", notes: "" },
  ],
  small_family: [
    { productName: "Arroz", quantity: 5, unit: "kg", notes: "" },
    { productName: "Feijão", quantity: 3, unit: "kg", notes: "" },
    { productName: "Óleo", quantity: 2, unit: "L", notes: "" },
    { productName: "Café", quantity: 500, unit: "g", notes: "" },
    { productName: "Leite", quantity: 6, unit: "L", notes: "" },
    { productName: "Açúcar", quantity: 2, unit: "kg", notes: "" },
    { productName: "Macarrão", quantity: 3, unit: "pct", notes: "" },
    { productName: "Papel higiênico", quantity: 12, unit: "un", notes: "" },
    { productName: "Detergente", quantity: 3, unit: "un", notes: "" },
    { productName: "Sabão em pó", quantity: 1, unit: "un", notes: "" },
  ],
  large_family: [
    { productName: "Arroz", quantity: 10, unit: "kg", notes: "" },
    { productName: "Feijão", quantity: 5, unit: "kg", notes: "" },
    { productName: "Óleo", quantity: 3, unit: "L", notes: "" },
    { productName: "Café", quantity: 1, unit: "kg", notes: "" },
    { productName: "Leite", quantity: 12, unit: "L", notes: "" },
    { productName: "Açúcar", quantity: 3, unit: "kg", notes: "" },
    { productName: "Macarrão", quantity: 5, unit: "pct", notes: "" },
    { productName: "Farinha de trigo", quantity: 2, unit: "kg", notes: "" },
    { productName: "Papel higiênico", quantity: 24, unit: "un", notes: "" },
    { productName: "Detergente", quantity: 4, unit: "un", notes: "" },
    { productName: "Sabão em pó", quantity: 2, unit: "un", notes: "" },
    { productName: "Água sanitária", quantity: 2, unit: "L", notes: "" },
  ],
};

export function createKitItems(kit: Kit): EditableItem[] {
  if (kit === "custom") return [];
  return kitProducts[kit].map((item, index) => ({ ...item, id: `${kit}-${index}` }));
}

export function normalizeWhatsapp(value: string) {
  return value.replace(/\D/g, "");
}

export function formatWhatsapp(value: string) {
  const digits = normalizeWhatsapp(value).replace(/^55/, "");
  if (digits.length < 10) return value;
  const ddd = digits.slice(0, 2);
  const local = digits.slice(2);
  const split = local.length === 9 ? 5 : 4;
  return `(${ddd}) ${local.slice(0, split)}-${local.slice(split)}`;
}

export function buildQuoteWhatsappUrl(data: {
  customerName: string;
  whatsapp: string;
  neighborhood: string;
  plan: Plan;
  kit: Kit;
  items: Array<{ productName: string; quantity: number; unit: string; notes?: string | undefined }>;
}) {
  const lines = data.items.map(
    (item) =>
      `• ${item.quantity} ${item.unit} — ${item.productName}${item.notes ? ` (${item.notes})` : ""}`,
  );
  const message = [
    "Olá! Acabei de montar meu rancho pelo RanchoFácil.",
    "",
    `Nome: ${data.customerName}`,
    `WhatsApp: ${formatWhatsapp(data.whatsapp)}`,
    `Bairro: ${data.neighborhood}`,
    `Plano de interesse: ${planLabels[data.plan]}`,
    `Kit-base: ${kitLabels[data.kit]}`,
    "",
    "Minha lista:",
    ...lines,
    "",
    "Podem preparar minha cotação?",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getReminderDueAt(deliveredAt: string | Date) {
  const delivered = deliveredAt instanceof Date ? deliveredAt : new Date(deliveredAt);
  return new Date(delivered.getTime() + REMINDER_DELAY_DAYS * 24 * 60 * 60 * 1000);
}
