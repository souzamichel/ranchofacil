# 📊 Etapa 2 — Validação de Mercado, Canvas e Tese do MVP

Este documento consolida a validação estratégica da ideia escolhida (**Cotação e Entrega de Rancho em Mercados e Atacadões**), iniciando pela região de **Foz do Iguaçu (PR)**.

---

## 🎯 1. A Dor Escolhida e Por Que Ela Vale um Negócio

Fazer compras mensais ou em grande quantidade ("rancho") em mercados e atacadões é uma tarefa pesada, demorada e cansativa. Aplicativos tradicionais de delivery (como o iFood) são ótimos para refeições rápidas e compras pequenas de emergência, mas não resolvem bem o **rancho grande do mês**, onde o cliente quer **economizar comparando preços** e **não carregar peso**.

### Público-Alvo Inicial (Foz do Iguaçu – PR)
- Casais com filhos que precisam de compras recorrentes e previsíveis;
- Pessoas sem tempo para enfrentar filas e corredores de atacadões;
- Moradores de bairros mais afastados dos grandes centros comerciais/atacarejos;
- Pessoas sem carro ou com dificuldade de locomoção.

---

## 📈 2. Tamanho de Mercado (`TAM`, `SAM` e `SOM`)

Para manter a análise realista, separamos **GMV** (*valor total das compras que passam pelo app*) de **Receita** (*comissão ou taxa retida pelo negócio*).

- **Premissa de ticket médio:** R\$ 800/mês por família em rancho.
- **Premissa de receita média:** R\$ 40/rancho (equivalente a 5% de comissão ou taxa de serviço).

| Nível | Base de Cálculo (IBGE Censo 2022) | Domicílios | GMV Estimado/ano | Receita Estimada/ano |
| :--- | :--- | :--- | :--- | :--- |
| **TAM** *(Total Brasil)* | Domicílios particulares permanentes ocupados no Brasil | 72,4 milhões | R\$ 695 bilhões | R\$ 34,7 bilhões |
| **SAM** *(Foz do Iguaçu)* | ~101 mil domicílios em Foz (285.415 hab ÷ 2,82 hab/domicílio) × 30% com perfil para pedir online/WhatsApp | ~30.300 | R\$ 291 milhões | R\$ 14,5 milhões |
| **SOM** *(Meta Ano 1)* | 0,5% do SAM (meta conservadora para operação local) | **150 famílias/mês** | R\$ 1,44 milhão *(R\$ 120 mil/mês)* | **R\$ 72 mil/ano** *(R\$ 6 mil/mês)* |

> **Meta do Piloto (primeiros 60 dias):** validar o fluxo completo com **15 a 20 famílias recorrentes** em Foz do Iguaçu.

---

## 🧩 3. Business Model Canvas

| Bloco | Definição para o MVP |
| :--- | :--- |
| **Segmentos de Clientes** | Famílias, casais com filhos, pessoas sem tempo, moradores distantes de atacadões e pessoas sem carro ou com mobilidade reduzida em Foz do Iguaçu. |
| **Proposta de Valor** | Montar a lista de rancho em minutos, receber cotação otimizada de mercados/atacadões e receber em casa sem filas, sem peso e com economia. |
| **Canais** | Landing Page + Formulário Web (Lovable), WhatsApp (fechamento e atendimento) e indicação local. |
| **Relacionamento com Clientes** | Atendimento consultivo e próximo via WhatsApp + lembretes mensais de reposição de rancho. |
| **Fontes de Receita** | **Freemium:** Plano Grátis até R\$ 300/pedido (máx. 3 pedidos/mês) com 5% de comissão do mercado; **Plano Pro** (assinatura mensal) para cestas acima de R\$ 300 e pedidos ilimitados. |
| **Recursos-Chave** | Aplicação Web (Lovable + Lovable Cloud), WhatsApp Business e rede inicial de 2 a 3 atacadões/mercados locais. |
| **Atividades-Chave** | Captar listas de rancho, cotar manualmente nos mercados na fase MVP, enviar orçamento no WhatsApp e acompanhar entregas/recompras. |
| **Parcerias-Chave** | Mercados e atacadões de Foz do Iguaçu (entrega própria do estabelecimento) e entregadores locais quando necessário. |
| **Estrutura de Custos** | Baixíssima no MVP: ferramentas de IA (Lovable/ChatGPT), tempo operacional de cotação manual e divulgação local. |

---

## 🧪 4. Tese do MVP e O Que Ficou Manual de Propósito

### Tese Central
> *"Famílias e moradores de Foz do Iguaçu aceitam montar sua lista de rancho em um formulário simples e fechar a compra pelo WhatsApp em troca de economia de tempo, preço competitivo e entrega em domicílio — e há disposição para assinar um plano pago quando o volume mensal supera o limite gratuito."*

### Hipóteses que o MVP precisa testar
1. **Demanda:** As pessoas realmente preenchem a lista de rancho e clicam para enviar no WhatsApp?
2. **Conversão:** Quantas cotações enviadas no WhatsApp viram compras pagas de fato?
3. **Recorrência:** Quem compra o primeiro rancho volta a pedir no mês seguinte quando recebe o lembrete?
4. **Monetização:** Os clientes demonstram interesse no **Plano Pro** ao ultrapassar o limite de R\$ 300 ou 3 pedidos/mês?

### ✋ O que ficou manual de propósito (Modelo Concierge / Mágico de Oz)
- **Cotação nos mercados:** Em vez de integrar ERPs ou cadastrar milhares de SKUs em tempo real, o operador cota manualmente a lista em 2 ou 3 atacadões locais.
- **Fechamento e pagamento:** O orçamento final, o link de pagamento/Pix e o agendamento da entrega são feitos manualmente pelo WhatsApp.
- **Por que isso é estratégico?** Evita meses de desenvolvimento complexo antes de provar a demanda e cria poder de barganha para negociar com os mercados quando já houver pedidos reais. *(Quando a demanda crescer a ponto de o manual não escalar, a tese estará validada para automatizar o portal dos mercados, n8n e Stripe).*
