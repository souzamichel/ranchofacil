import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, CheckCircle2, Minus, Plus, Send, ShoppingBasket, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitQuoteRequest } from "@/lib/quotes.functions";
import {
  buildQuoteWhatsappUrl,
  createKitItems,
  kitLabels,
  quoteSubmissionSchema,
  type EditableItem,
  type Kit,
  type Plan,
  type QuoteSubmission,
} from "@/lib/ranchofacil";
import { cn } from "@/lib/utils";

const kits: Array<{ id: Kit; description: string }> = [
  { id: "couple", description: "Essenciais em porções enxutas" },
  { id: "small_family", description: "Um rancho equilibrado para a rotina" },
  { id: "large_family", description: "Mais quantidade para a casa toda" },
  { id: "custom", description: "Comece do zero, do seu jeito" },
];

type SubmittedQuote = QuoteSubmission & { id: string };

export function QuoteForm({ plan, onPlanChange }: { plan: Plan; onPlanChange: (plan: Plan) => void }) {
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [kit, setKit] = useState<Kit>("small_family");
  const [items, setItems] = useState<EditableItem[]>(() => createKitItems("small_family"));
  const [isRecurring, setIsRecurring] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SubmittedQuote | null>(null);
  const submit = useServerFn(submitQuoteRequest);
  const mutation = useMutation({ mutationFn: submit });

  function selectKit(nextKit: Kit) {
    setKit(nextKit);
    setItems(createKitItems(nextKit));
  }

  function selectPlan(nextPlan: Plan) {
    onPlanChange(nextPlan);
    if (nextPlan === "free") {
      setIsRecurring(false);
      setWhatsappConsent(false);
    }
  }

  function updateItem(id: string, patch: Partial<EditableItem>) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    const parsed = quoteSubmissionSchema.safeParse({
      customerName,
      whatsapp,
      neighborhood,
      plan,
      kit,
      isRecurring,
      whatsappConsent,
      items: items.map((item) => ({
        productName: item.productName,
        quantity: item.quantity,
        unit: item.unit,
        notes: item.notes ?? "",
      })),
      trap,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      toast.error("Revise os campos destacados antes de enviar.");
      return;
    }

    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: ({ id }) => {
          setSubmitted({ ...parsed.data, id });
          toast.success("Seu rancho foi salvo com sucesso.");
        },
        onError: (error) => {
          toast.error(error instanceof Error ? error.message : "Não foi possível enviar agora.");
        },
      },
    );
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-primary/20 bg-card p-6 text-center shadow-xl shadow-primary/10 sm:p-10">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
          <CheckCircle2 className="size-8" />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">Pedido {submitted.id.slice(0, 8)}</p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight">Sua lista está com a gente!</h3>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          Salvamos seu rancho como um novo pedido. Agora envie a lista pelo WhatsApp para agilizar o contato com nossa equipe.
        </p>
        <div className="mx-auto mt-6 max-w-md rounded-2xl bg-background p-5 text-left">
          <p className="font-semibold">{submitted.customerName}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {submitted.neighborhood} · {submitted.items.length} {submitted.items.length === 1 ? "item" : "itens"} · Plano {submitted.plan === "pro" ? "Pro" : "Grátis"}
          </p>
        </div>
        <Button asChild size="lg" className="mt-7 h-13 w-full rounded-xl text-base sm:w-auto">
          <a href={buildQuoteWhatsappUrl(submitted)} target="_blank" rel="noreferrer">
            <Send /> Enviar Lista no WhatsApp
          </a>
        </Button>
        <button
          type="button"
          className="mt-5 block w-full cursor-pointer text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
          onClick={() => setSubmitted(null)}
        >
          Revisar ou montar outra lista
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="overflow-hidden rounded-3xl border bg-card shadow-xl shadow-primary/8">
      <div className="border-b bg-secondary/45 p-6 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-bold text-primary shadow-sm">
          <ShoppingBasket className="size-3.5" /> Leva cerca de 2 minutos
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">Conte o que sua casa precisa</h3>
        <p className="mt-2 text-sm text-muted-foreground">Sem compromisso. Você revisa tudo antes de enviar.</p>
      </div>

      <div className="space-y-8 p-5 sm:p-8">
        <section aria-labelledby="dados-pessoais">
          <h4 id="dados-pessoais" className="mb-4 font-display text-lg font-bold">1. Seus dados</h4>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome completo" error={errors["customerName"]} className="sm:col-span-2">
              <Input
                id="customerName"
                name="customerName"
                autoComplete="name"
                value={customerName}
                onChange={(event) => setCustomerName(event.currentTarget.value)}
                placeholder="Ex.: Maria Souza"
                className="h-12 rounded-xl"
                aria-invalid={Boolean(errors["customerName"])}
              />
            </Field>
            <Field label="WhatsApp com DDD" error={errors["whatsapp"]}>
              <Input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={whatsapp}
                onChange={(event) => setWhatsapp(event.currentTarget.value)}
                placeholder="(45) 98888-7777"
                className="h-12 rounded-xl"
                aria-invalid={Boolean(errors["whatsapp"])}
              />
            </Field>
            <Field label="Bairro em Foz do Iguaçu" error={errors["neighborhood"]}>
              <Input
                id="neighborhood"
                name="neighborhood"
                autoComplete="address-level3"
                value={neighborhood}
                onChange={(event) => setNeighborhood(event.currentTarget.value)}
                placeholder="Ex.: Vila A"
                className="h-12 rounded-xl"
                aria-invalid={Boolean(errors["neighborhood"])}
              />
            </Field>
          </div>
        </section>

        <section aria-labelledby="plano-escolhido">
          <h4 id="plano-escolhido" className="mb-4 font-display text-lg font-bold">2. Escolha seu plano</h4>
          <div className="grid grid-cols-2 gap-3">
            {(["free", "pro"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={plan === option}
                onClick={() => selectPlan(option)}
                className={cn(
                  "relative cursor-pointer rounded-2xl border-2 p-4 text-left transition-all",
                  plan === option ? "border-primary bg-secondary/60" : "border-border bg-background hover:border-primary/40",
                )}
              >
                {plan === option && (
                  <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" />
                  </span>
                )}
                <span className="block font-display text-lg font-bold">{option === "free" ? "Grátis" : "Pro"}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{option === "free" ? "Para experimentar" : "R$ 19,90/mês"}</span>
              </button>
            ))}
          </div>
          {plan === "pro" && (
            <div className="mt-4 space-y-3 rounded-2xl bg-accent/60 p-4">
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox
                  checked={isRecurring}
                  onCheckedChange={(checked) => setIsRecurring(checked === true)}
                  className="mt-0.5"
                  aria-label="Ativar lista recorrente mensal"
                />
                <span><strong>Ativar lista recorrente mensal</strong><span className="mt-1 block text-xs text-muted-foreground">Guarde esta lista para facilitar a próxima recompra.</span></span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 text-sm">
                <Checkbox
                  checked={whatsappConsent}
                  onCheckedChange={(checked) => setWhatsappConsent(checked === true)}
                  className="mt-0.5"
                  aria-label="Autorizar lembretes automáticos pelo WhatsApp"
                />
                <span><strong>Autorizo os lembretes pelo WhatsApp</strong><span className="mt-1 block text-xs text-muted-foreground">Você poderá cancelar depois pelo atendimento.</span></span>
              </label>
              {errors["whatsappConsent"] && <p className="text-sm text-destructive">{errors["whatsappConsent"]}</p>}
            </div>
          )}
          <p className="mt-3 text-xs text-muted-foreground">Nenhuma cobrança será feita nesta etapa.</p>
        </section>

        <section aria-labelledby="kit-base">
          <h4 id="kit-base" className="mb-4 font-display text-lg font-bold">3. Comece com um kit</h4>
          <div className="grid gap-3 sm:grid-cols-2">
            {kits.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={kit === option.id}
                onClick={() => selectKit(option.id)}
                className={cn(
                  "cursor-pointer rounded-2xl border-2 p-4 text-left transition-all",
                  kit === option.id ? "border-primary bg-secondary/50" : "hover:border-primary/40",
                )}
              >
                <span className="flex items-center justify-between gap-2 font-semibold">
                  {kitLabels[option.id]}
                  {kit === option.id && <Check className="size-4 text-primary" />}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">{option.description}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="lista-itens">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h4 id="lista-itens" className="font-display text-lg font-bold">4. Revise sua lista</h4>
              <p className="mt-1 text-xs text-muted-foreground">Edite quantidades, marcas e observações.</p>
            </div>
            <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-semibold">{items.length} itens</span>
          </div>
          {errors["items"] && <p className="mb-3 text-sm text-destructive">{errors["items"]}</p>}
          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={item.id} className="rounded-2xl border bg-background p-4">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <Label htmlFor={`product-${item.id}`} className="sr-only">Produto {index + 1}</Label>
                  <Input
                    id={`product-${item.id}`}
                    value={item.productName}
                    onChange={(event) => updateItem(item.id, { productName: event.currentTarget.value })}
                    placeholder="Nome do produto"
                    className="h-10 border-0 bg-muted/60 font-semibold shadow-none"
                  />
                  <Button type="button" variant="ghost" size="icon-sm" onClick={() => setItems((current) => current.filter((currentItem) => currentItem.id !== item.id))} aria-label={`Remover ${item.productName || `item ${index + 1}`}`}>
                    <Trash2 className="text-muted-foreground" />
                  </Button>
                </div>
                <div className="mt-3 grid grid-cols-[1fr_5rem_5.5rem] items-end gap-2">
                  <div>
                    <Label htmlFor={`quantity-${item.id}`} className="mb-1.5 text-xs text-muted-foreground">Quantidade</Label>
                    <div className="flex items-center rounded-lg border bg-card">
                      <button type="button" className="flex h-9 w-8 cursor-pointer items-center justify-center text-muted-foreground" onClick={() => updateItem(item.id, { quantity: Math.max(0, item.quantity - 1) })} aria-label={`Diminuir ${item.productName}`}><Minus className="size-3.5" /></button>
                      <Input
                        id={`quantity-${item.id}`}
                        type="number"
                        min="0"
                        step="0.5"
                        value={item.quantity}
                        onChange={(event) => updateItem(item.id, { quantity: Number(event.currentTarget.value) })}
                        className="h-9 min-w-0 border-0 bg-transparent px-0 text-center shadow-none"
                      />
                      <button type="button" className="flex h-9 w-8 cursor-pointer items-center justify-center text-muted-foreground" onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })} aria-label={`Aumentar ${item.productName}`}><Plus className="size-3.5" /></button>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor={`unit-${item.id}`} className="mb-1.5 text-xs text-muted-foreground">Unidade</Label>
                    <Input id={`unit-${item.id}`} value={item.unit} onChange={(event) => updateItem(item.id, { unit: event.currentTarget.value })} className="h-9 px-2 text-center" />
                  </div>
                  <div className="text-right text-xs text-muted-foreground">Item {index + 1}</div>
                </div>
                <Label htmlFor={`notes-${item.id}`} className="sr-only">Observações para {item.productName}</Label>
                <Textarea
                  id={`notes-${item.id}`}
                  value={item.notes ?? ""}
                  onChange={(event) => updateItem(item.id, { notes: event.currentTarget.value })}
                  placeholder="Marca preferida ou observação (opcional)"
                  className="mt-3 min-h-9 resize-none border-0 bg-transparent px-0 py-1 text-xs shadow-none focus-visible:ring-0"
                  rows={1}
                />
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="outline"
            className="mt-4 w-full rounded-xl border-dashed"
            onClick={() => setItems((current) => [...current, { id: crypto.randomUUID(), productName: "", quantity: 1, unit: "un", notes: "" }])}
          >
            <Plus /> Adicionar outro item
          </Button>
        </section>

        <div className="hidden" aria-hidden="true">
          <Label htmlFor="company-site">Não preencha</Label>
          <Input id="company-site" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.currentTarget.value)} />
        </div>

        <Button type="submit" size="lg" disabled={mutation.isPending} className="h-14 w-full rounded-xl text-base font-bold">
          {mutation.isPending ? "Salvando seu rancho..." : "Salvar e montar minha cotação"}
          {!mutation.isPending && <Send />}
        </Button>
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          Ao enviar, você concorda que nossa equipe use estes dados para preparar e responder à sua cotação.
        </p>
      </div>
    </form>
  );
}

function Field({ label, error, className, children }: { label: string; error?: string | undefined; className?: string | undefined; children: React.ReactNode }) {
  const id = label === "Nome completo" ? "customerName" : label.startsWith("WhatsApp") ? "whatsapp" : "neighborhood";
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2">{label}</Label>
      {children}
      {error && <p className="mt-1.5 text-xs text-destructive" role="alert">{error}</p>}
    </div>
  );
}
