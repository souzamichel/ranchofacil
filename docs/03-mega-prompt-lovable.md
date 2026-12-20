# ⚡ Etapa 3 — Mega Prompt para o Lovable

> **Dica de economia de créditos:** Revise este prompt antes de colar no **Lovable**. Use o **Lovable Cloud** como back-end (sem configurar banco externo) e ative o modo **Plan** para conferir o que o Lovable vai criar antes de executar.

---

## 📋 Mega Prompt (Copie e cole no Lovable)

```markdown
Quero construir o MVP de uma aplicação web chamada **RanchoFácil**, um serviço de cotação e entrega de compras grandes de supermercado/atacarejo ("rancho") para famílias e moradores de Foz do Iguaçu (PR).

Use o back-end nativo do **Lovable Cloud** para persistência dos dados (não use banco externo).

---

### 🎨 Identidade Visual e Tom de Voz
- **Estilo:** Moderno, limpo, acolhedor e confiável (mobile-first).
- **Paleta de cores:** Verde esmeralda (`#16A34A`) para ações principais e economia, Laranja suave (`#F97316`) para destaques/ofertas, fundo claro (`#F8FAFC`) e texto grafite (`#1E293B`).
- **Tom de voz:** Prático, próximo e transparente, em Português (Brasil).

---

### 📱 Fluxo 1 — Página Pública (Landing Page + Formulário de Rancho)

1. **Hero Section:**
   - Título forte: *"Seu rancho do mês sem filas, sem peso e com o melhor preço."*
   - Subtítulo explicando que o cliente monta a lista em 2 minutos, nós cotamos nos atacadões de Foz do Iguaçu e entregamos em casa.
   - Botão CTA principal que rola até o formulário de montagem do rancho.

2. **Para quem é & Como funciona (3 passos):**
   - Ideal para casais com filhos, quem não tem tempo, mora longe de atacadões ou está sem carro.
   - Passos: (1) Monte sua lista -> (2) Receba a cotação no WhatsApp -> (3) Receba em casa.

3. **Planos (Teste de Monetização):**
   - **Plano Grátis:** Até 3 pedidos/mês com valor estimado de até R$ 300 por cesta.
   - **Plano Pro (R$ 19,90/mês):** Pedidos e valor ilimitados + lista recorrente mensal + lembretes automáticos.
   - O usuário pode selecionar qual plano prefere no formulário (apenas para registro de interesse no MVP, sem checkout/pagamento integrado).

4. **Formulário Interativo "Monte seu Rancho":**
   - Campos: Nome completo, WhatsApp, Bairro em Foz do Iguaçu, Plano escolhido (Grátis ou Pro).
   - Seleção rápida de **Kit-base** (ex.: *Casal*, *Família Pequena*, *Família Grande* ou *Lista Personalizada*) que pré-preenche uma lista editável de itens essenciais (arroz, feijão, óleo, café, leite, produtos de limpeza, etc.) com quantidades e campo para observações/marcas preferidas.
   - Ao enviar:
     - Salva o pedido no banco do Lovable Cloud com status `"Novo Lead"`.
     - Exibe confirmação e um botão **"Enviar Lista no WhatsApp"** que abre `https://wa.me/5545999999999?text=...` já com os dados do cliente e a lista formatada no corpo da mensagem.

---

### 🛠️ Fluxo 2 — Painel Administrativo (`/admin`)

Crie uma área administrativa protegida por login simples (Lovable Cloud Auth) com 4 abas:
1. **Leads / Cotações:** Lista de pedidos recebidos com nome, WhatsApp, bairro, plano escolhido, lista de itens, status (`Novo Lead`, `Em Cotação`, `Orçamento Enviado`, `Fechado`, `Cancelado`) e botão para abrir conversa no WhatsApp ou converter lead em cliente.
2. **Clientes:** Cadastro de clientes convertidos (com histórico de pedidos e plano: Grátis ou Pro).
3. **Entregas:** Controle de entregas agendadas (data, endereço/bairro, mercado parceiro escolhido e status: `Agendada`, `Em Rota`, `Entregue`).
4. **Lembretes:** Lista de lembretes de recompra mensal (ex.: avisar o cliente 25 dias após o último rancho para renovar a lista).
```
