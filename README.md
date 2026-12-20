# 🚀 MeuNegocioAI — RanchoFácil (Cotação e Entrega de Rancho com IA)

> Projeto prático desenvolvido para o desafio da **DIO (Digital Innovation One)** com foco em validação de negócio usando IA como co-founder e construção de um **MVP funcional no Lovable**.

> **Repositórios do projeto:**
> - **Aplicação (código):** [github.com/souzamichel/ranchofacil](https://github.com/souzamichel/ranchofacil)
> - **Documentação da atividade:** [github.com/souzamichel/MeuNegocioAI](https://github.com/souzamichel/MeuNegocioAI)

---

## 📌 Sobre o Projeto

Este repositório documenta a jornada completa de concepção, validação de mercado e prototipação do **RanchoFácil**, um serviço de cotação e entrega de compras grandes de supermercado/atacarejo ("rancho") para a região de **Foz do Iguaçu (PR)**.

### 🗺️ Status das Etapas

- [x] **Etapa 1 — Levantamento e Análise das Dores:** Ideação de 3 propostas de negócio e análise comparativa para viabilidade de MVP.
- [x] **Etapa 2 — Validação de Mercado:** Escolha da dor final, estimativa de mercado (`TAM`, `SAM` e `SOM`), *Business Model Canvas*, tese do MVP e escopo manual.
- [x] **Etapa 3 — Mega Prompt Estruturado:** Especificação completa em Markdown pronta para o Lovable (fluxo do cliente, painel admin e Lovable Cloud).
- [x] **Etapa 4 — Construção e Testes no Lovable:** Protótipo construído e testado como cliente (landing, formulário, confirmação e login do admin). O painel administrativo completo ficou fora desta entrega por limite de créditos no Lovable.
- [x] **Etapa 5 — Publicação e Portfólio:** Aplicação publicada, código sincronizado no GitHub e evidências visuais adicionadas ao repositório.

> **Nota de status (Etapa 4):** o objetivo desta entrega é um **protótipo funcional** para demonstrar o fluxo e os recursos do produto, não um MVP pronto para o usuário final. A publicação pode ser feita com um link de WhatsApp de demonstração; o chip dedicado fica para uma fase posterior. Decisão e plano completo em [`docs/04-decisoes-e-proximos-passos.md`](./docs/04-decisoes-e-proximos-passos.md).

---

## 🎯 Dor Escolhida e Proposta de Valor

Fazer compras grandes do mês ("rancho") em mercados e atacadões exige tempo, transporte e esforço físico. Aplicativos tradicionais de delivery atendem bem compras pequenas e rápidas, mas não resolvem o **rancho mensal** com foco em **comparação de preço e comodidade**.

O **RanchoFácil** atende inicialmente **Foz do Iguaçu (PR)**, com foco em:
- Casais com filhos;
- Pessoas sem tempo para enfrentar filas;
- Moradores distantes de grandes mercados/atacarejos;
- Pessoas sem carro ou com dificuldade de locomoção.

---

## 📊 Tamanho de Mercado (`TAM`, `SAM` e `SOM`)

Baseado nos dados do **Censo Demográfico 2022 (IBGE)**, considerando rancho médio de **R\$ 800/mês** e receita estimada de **R\$ 40/rancho** (5%):

| Nível | Base de Cálculo | Domicílios | GMV Estimado/ano | Receita Estimada/ano |
| :--- | :--- | :--- | :--- | :--- |
| **TAM** *(Brasil)* | Domicílios particulares ocupados no país | 72,4 milhões | R\$ 695 bilhões | R\$ 34,7 bilhões |
| **SAM** *(Foz do Iguaçu)* | ~101 mil domicílios × 30% com perfil digital | ~30.300 | R\$ 291 milhões | R\$ 14,5 milhões |
| **SOM** *(Meta Ano 1)* | 0,5% do SAM | **150 famílias/mês** | R\$ 1,44 milhão | **R\$ 72 mil/ano** |

---

## 🧪 Tese do MVP e Escopo Manual

- **Tese:** Famílias e moradores de Foz do Iguaçu aceitam montar sua lista de rancho em um formulário simples e fechar a compra via WhatsApp em troca de economia e entrega em casa — com disposição para migrar para um **Plano Pro** quando o volume mensal supera o limite gratuito (**Plano Grátis:** até R\$ 300/pedido e máx. 3 pedidos/mês).
- **O que ficou manual de propósito:** A cotação nos atacadões locais, o envio do orçamento, o link de pagamento/Pix e o agendamento da entrega acontecem manualmente via **WhatsApp** para validar a demanda antes de integrar ERPs de mercados ou gateways de pagamento.

### 🧪 Escopo desta entrega: protótipo funcional

Esta entrega é um **protótipo** para demonstrar o fluxo e os recursos do RanchoFácil, não um produto pronto para o usuário final.

- **Real:** landing page, formulário de montagem do rancho, persistência no Lovable Cloud, tela de confirmação do pedido e login da área administrativa.
- **Demonstração:** o envio para o WhatsApp usa um número fictício de demonstração; a cotação nos mercados, o pagamento e a entrega continuam manuais, como previsto no escopo do MVP. Em produção, o número será substituído pelo dedicado.
- **Não implementado nesta entrega:** painel administrativo completo com as abas de Leads, Clientes, Entregas e Lembretes. O limite de créditos do Lovable impediu a implementação; a especificação está no mega prompt e o escopo está descrito em [`docs/04-decisoes-e-proximos-passos.md`](./docs/04-decisoes-e-proximos-passos.md).
- **Fora de escopo:** integração com ERP de mercados, gateway de pagamento, WhatsApp API e validação com clientes reais.

📄 **Documentação detalhada da Etapa 2 (Canvas, hipóteses e escopo):**
👉 [`docs/02-validacao-e-canvas.md`](./docs/02-validacao-e-canvas.md)

⚡ **Mega Prompt pronto para colar no Lovable:**  
👉 [`docs/03-mega-prompt-lovable.md`](./docs/03-mega-prompt-lovable.md)

---

## 📁 Estrutura do Repositório

```text
ranchofacil/
├── README.md                              # Documentação principal do projeto
├── MeuNegócioAI.txt                       # Enunciado e diretrizes do desafio da DIO
├── docs/
│   ├── 01-ideacao-e-analise-de-dores.md   # Detalhamento das 3 ideias e análise de co-founder
│   ├── 02-validacao-e-canvas.md           # TAM/SAM/SOM, Business Model Canvas, Tese e Escopo Manual
│   ├── 03-mega-prompt-lovable.md          # Mega Prompt em Markdown para gerar o MVP no Lovable
│   ├── 04-decisoes-e-proximos-passos.md   # Decisão do canal WhatsApp e plano de execução sem chip
│   ├── 05-kits-base.md                    # Proposta de kits-base do formulário de rancho
│   └── assets/prints/                     # Prints da aplicação publicada
├── src/                                   # Código da aplicação (React + TanStack Router)
├── drizzle/                               # Schema e migrations do banco
├── supabase/                              # Configuração do Lovable Cloud/Supabase
├── package.json                           # Dependências e scripts
└── .env.example                           # Exemplo de variáveis de ambiente
```

---

## 🌐 Aplicação Publicada

- **URL:** [https://screenshot-to-scene-0300.lovable.app/](https://screenshot-to-scene-0300.lovable.app/)
- **Status:** no ar, com landing page, formulário, confirmação de pedido e login da área administrativa.

> A URL é a gerada automaticamente pelo Lovable. Para o portfólio, o ideal é renomear o projeto para `ranchofacil` e publicar em um endereço mais legível.

---

## 📸 Evidências Visuais

Prints extraídos da aplicação publicada:

| Tela | Imagem |
| :--- | :--- |
| Hero e proposta de valor | [`page-02.png`](./docs/assets/prints/page-02.png) |
| Público-alvo | [`page-03.png`](./docs/assets/prints/page-03.png) |
| Como funciona | [`page-04.png`](./docs/assets/prints/page-04.png) |
| Planos Grátis e Pro | [`page-05.png`](./docs/assets/prints/page-05.png) |
| Início do formulário | [`page-07.png`](./docs/assets/prints/page-07.png) |
| Lista editável de itens | [`page-08.png`](./docs/assets/prints/page-08.png) |
| Envio do pedido | [`page-09.png`](./docs/assets/prints/page-09.png) |
| Footer e links | [`page-10.png`](./docs/assets/prints/page-10.png) |

---

## ✅ O Que Foi Entregue

- Landing page com proposta de valor, público-alvo, como funciona e planos.
- Formulário "Monte seu Rancho" com dados do cliente, escolha de plano e kits-base editáveis.
- Persistência do pedido no Lovable Cloud com status inicial de novo lead.
- Tela de confirmação com resumo do pedido e botão "Enviar Lista no WhatsApp".
- Área administrativa com tela de login.

## ⏳ O Que Ficou Para a Próxima Fase

- Painel administrativo completo (Leads, Clientes, Entregas e Lembretes).
- Mudança de status do lead e conversão em cliente.
- Valor estimado do pedido e aviso do limite de R$ 300 do Plano Grátis.
- Revisão de segurança do histórico do Git e do código.
- Teste com clientes reais e coleta de evidências de conversão.

## 🔧 Correções Aplicadas

- Ajustes de conteúdo e identidade visual durante a construção no Lovable.
- Remoção do `.env` do versionamento e criação do `.env.example`.
- Push para o `main` sincronizado com o Lovable.
- Número fictício de WhatsApp documentado como decisão de protótipo.

## 🔮 Melhorias Futuras (opcionais)

- Tratamento de erro no envio de e-mail.
- Ajuste de contraste dos planos.
- Alinhamento do documento de kits ao código.
- Renomeação do pacote para `ranchofacil`.
