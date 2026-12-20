import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Baby,
  CarFront,
  Check,
  Clock3,
  Home,
  ListChecks,
  MessageCircle,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

import heroAsset from "@/assets/ranchofacil-hero.png.asset.json";
import { Brand } from "@/components/brand";
import { QuoteForm } from "@/components/quote-form";
import { Button } from "@/components/ui/button";
import type { Plan } from "@/lib/ranchofacil";
import { cn } from "@/lib/utils";

const audiences = [
  { icon: Baby, title: "Casais com filhos", text: "Mais espaço na agenda para cuidar de quem importa." },
  { icon: Clock3, title: "Rotina sem folga", text: "Sua compra grande sem virar mais uma tarefa demorada." },
  { icon: CarFront, title: "Sem carro ou longe do atacado", text: "Você monta a lista e o rancho chega até sua casa." },
];

const steps = [
  { number: "01", icon: ListChecks, title: "Monte sua lista", text: "Escolha um kit e ajuste produtos, quantidades e marcas em poucos minutos." },
  { number: "02", icon: MessageCircle, title: "Receba a cotação", text: "Comparamos sua lista nos atacadões de Foz e falamos com você pelo WhatsApp." },
  { number: "03", icon: PackageCheck, title: "Receba em casa", text: "Você confirma a opção que prefere e combina a entrega com nossa equipe." },
];

export function Landing() {
  const [plan, setPlan] = useState<Plan>("free");

  function choosePlan(nextPlan: Plan) {
    setPlan(nextPlan);
    document.getElementById("monte-seu-rancho")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <section className="relative isolate min-h-svh bg-hero">
        <div className="pointer-events-none absolute -right-32 top-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-72 rounded-full bg-brand-orange/10 blur-3xl" />
        <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <a href="#inicio" aria-label="RanchoFácil — início"><Brand /></a>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex" aria-label="Navegação principal">
            <a className="transition-colors hover:text-primary" href="#como-funciona">Como funciona</a>
            <a className="transition-colors hover:text-primary" href="#planos">Planos</a>
            <Link className="transition-colors hover:text-primary" to="/login">Área administrativa</Link>
          </nav>
          <Button asChild className="hidden rounded-full sm:inline-flex"><a href="#monte-seu-rancho">Montar meu rancho <ArrowRight /></a></Button>
          <Button asChild size="icon" className="rounded-full sm:hidden"><a href="#monte-seu-rancho" aria-label="Montar meu rancho"><ArrowDown /></a></Button>
        </header>

        <div id="inicio" className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-24 lg:pt-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-4 py-2 text-xs font-bold text-primary shadow-sm">
              <MapPin className="size-3.5" /> Feito para quem vive em Foz do Iguaçu
            </div>
            <h1 className="mt-7 text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.7rem]">
              Seu rancho do mês <span className="text-primary">sem filas, sem peso</span> e com o melhor preço.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Monte sua lista em 2 minutos. Nós cotamos nos atacadões de Foz do Iguaçu e entregamos tudo na sua casa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-14 rounded-full px-7 text-base font-bold shadow-lg shadow-primary/20">
                <a href="#monte-seu-rancho">Montar meu rancho <ArrowRight /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 rounded-full border-primary/20 bg-card/70 px-7 text-base">
                <a href="#como-funciona">Ver como funciona <ArrowDown /></a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-primary" /> Sem compromisso</span>
              <span className="inline-flex items-center gap-2"><Sparkles className="size-4 text-brand-orange" /> Cotação personalizada</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-primary/10" />
            <img
              src={heroAsset.url}
              alt="Cesta com alimentos frescos, itens de mercado e sacola de entrega em uma casa iluminada"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl shadow-primary/20"
            />
            <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border bg-card/95 p-4 shadow-xl backdrop-blur sm:left-8 sm:right-auto sm:min-w-72">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><Home className="size-5" /></span>
              <div className="min-w-0">
                <p className="font-display font-bold">Do atacadão à sua porta</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Você escolhe, a gente resolve.</p>
              </div>
            </div>
            <div className="absolute -right-2 -top-5 rounded-2xl bg-brand-orange px-4 py-3 text-brand-orange-foreground shadow-lg sm:-right-5">
              <p className="text-xs font-medium opacity-90">Sua lista</p>
              <p className="font-display text-lg font-extrabold">em 2 minutos</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-card py-16 sm:py-20" aria-labelledby="para-quem">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">Cabe na sua rotina</p>
              <h2 id="para-quem" className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Para quem quer comprar bem sem complicar o mês.</h2>
            </div>
            <p className="max-w-2xl text-muted-foreground lg:justify-self-end">Do casal que está começando uma casa à família que já virou especialista em fazer render: o rancho é seu, do seu jeito.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {audiences.map((item) => (
              <article key={item.title} className="group rounded-3xl border bg-background p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary"><item.icon className="size-6" /></span>
                <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-10 py-20 sm:py-28" aria-labelledby="como-funciona-titulo">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Simples de verdade</p>
            <h2 id="como-funciona-titulo" className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Você faz a lista. O resto fica com a gente.</h2>
          </div>
          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            <div className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-primary/20 md:block" />
            {steps.map((step) => (
              <article key={step.number} className="relative text-center">
                <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                  <step.icon className="size-7" />
                  <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-brand-orange text-xs font-extrabold text-brand-orange-foreground">{step.number}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="scroll-mt-10 bg-foreground py-20 text-primary-foreground sm:py-24" aria-labelledby="planos-titulo">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">Comece no seu ritmo</p>
              <h2 id="planos-titulo" className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Um plano para experimentar. Outro para não pensar mais nisso.</h2>
            </div>
            <p className="text-primary-foreground/65 lg:justify-self-end">Nesta fase inicial, sua escolha registra apenas seu interesse. Não há cobrança nem contratação automática.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <PlanCard
              title="Grátis"
              price="R$ 0"
              description="Para conhecer o RanchoFácil no seu próximo rancho."
              features={["Até 3 pedidos por mês", "Cestas estimadas de até R$ 300", "Cotação personalizada pelo WhatsApp"]}
              selected={plan === "free"}
              onSelect={() => choosePlan("free")}
            />
            <PlanCard
              featured
              title="Pro"
              price="R$ 19,90"
              suffix="/mês"
              description="Para transformar a compra do mês em uma rotina automática."
              features={["Pedidos e valores ilimitados", "Lista recorrente mensal", "Lembretes automáticos de recompra"]}
              selected={plan === "pro"}
              onSelect={() => choosePlan("pro")}
            />
          </div>
        </div>
      </section>

      <section id="monte-seu-rancho" className="scroll-mt-8 py-20 sm:py-28" aria-labelledby="formulario-titulo">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:px-10">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">Vamos ao seu rancho</p>
            <h2 id="formulario-titulo" className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Sua próxima compra grande começa aqui.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Não precisa saber todas as quantidades agora. Escolha um kit como ponto de partida e ajuste o que quiser.</p>
            <div className="mt-8 space-y-4 rounded-3xl border bg-card p-6">
              <p className="font-display font-bold">O que acontece depois?</p>
              {["Sua lista fica salva com segurança", "Você envia o resumo pelo WhatsApp", "Nossa equipe começa a cotação"].map((text) => (
                <p key={text} className="flex items-center gap-3 text-sm text-muted-foreground"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Check className="size-3.5" /></span>{text}</p>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground"><UsersRound className="size-5 text-primary" /> Atendimento próximo, do início à entrega.</div>
          </div>
          <QuoteForm plan={plan} onPlanChange={setPlan} />
        </div>
      </section>

      <footer className="border-t bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div><Brand /><p className="mt-3 max-w-sm text-sm text-muted-foreground">Cotação e entrega de compras grandes para famílias em Foz do Iguaçu.</p></div>
          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
            <a className="inline-flex items-center gap-2 font-semibold text-primary" href="https://wa.me/5545988887777" target="_blank" rel="noreferrer"><MessageCircle className="size-4" /> Falar no WhatsApp</a>
            <Link className="text-muted-foreground hover:text-primary" to="/login">Área administrativa</Link>
          </div>
        </div>
        <div className="border-t px-5 py-5 text-center text-xs text-muted-foreground">RanchoFácil · Praticidade para a sua casa, cuidado com o seu mês.</div>
      </footer>
    </div>
  );
}

function PlanCard({ title, price, suffix, description, features, selected, onSelect, featured = false }: { title: string; price: string; suffix?: string; description: string; features: string[]; selected: boolean; onSelect: () => void; featured?: boolean }) {
  return (
    <article className={cn("relative rounded-3xl border p-7 sm:p-8", featured ? "border-primary bg-primary text-primary-foreground" : "border-white/10 bg-white/5", selected && "ring-2 ring-brand-orange ring-offset-4 ring-offset-foreground")}>
      {featured && <span className="absolute right-6 top-6 rounded-full bg-brand-orange px-3 py-1 text-xs font-bold text-brand-orange-foreground">Mais completo</span>}
      <h3 className="font-display text-2xl font-bold">Plano {title}</h3>
      <p className={cn("mt-3 max-w-sm text-sm", featured ? "text-primary-foreground/75" : "text-primary-foreground/60")}>{description}</p>
      <p className="mt-7 font-display text-4xl font-extrabold">{price}<span className="ml-1 text-sm font-medium opacity-65">{suffix}</span></p>
      <ul className="mt-7 space-y-3">
        {features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm"><span className={cn("flex size-5 items-center justify-center rounded-full", featured ? "bg-white/15" : "bg-primary/20 text-primary")}><Check className="size-3" /></span>{feature}</li>)}
      </ul>
      <Button type="button" onClick={onSelect} variant={featured ? "secondary" : "outline"} className={cn("mt-8 h-12 w-full rounded-xl font-bold", !featured && "border-white/20 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground")}>
        {selected ? "Plano selecionado" : `Escolher ${title}`} <ArrowRight />
      </Button>
    </article>
  );
}
