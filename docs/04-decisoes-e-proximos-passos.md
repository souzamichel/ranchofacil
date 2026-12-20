# 📌 Etapa 4 — Decisões Técnicas e Plano de Execução sem Chip

Este documento registra a decisão sobre o canal de WhatsApp e organiza o que pode ser feito **antes** da compra do chip dedicado, para o projeto não ficar bloqueado.

---

## 🎯 Escopo desta entrega: protótipo funcional

O objetivo é entregar o **projeto do desafio** com um protótipo que demonstra o fluxo e os recursos do RanchoFácil — não um MVP pronto para o usuário final.

- **Real:** landing page, formulário, persistência no Lovable Cloud, painel administrativo e mudança de status.
- **Demonstração:** o botão de WhatsApp pode usar um link de demonstração; a cotação, o pagamento e a entrega seguem manuais.
- **Fora de escopo:** ERP de mercados, gateway de pagamento, WhatsApp API e validação com clientes reais.

---

## ✅ Decisão registrada: canal de WhatsApp

| Item | Definição |
| :--- | :--- |
| **Modelo adotado** | WhatsApp direto (`wa.me`) com **número dedicado ao projeto** |
| **Número pessoal** | **Não será usado em produção** |
| **Formato do link** | Link de mensagem do WhatsApp Business (`wa.me/message/CODIGO`), que não expõe o número no HTML da página |
| **Status** | ⏳ Aguardando compra/ativação do chip pré-pago |
| **Alternativa descartada** | Chat interno no app como frontend + WhatsApp como backend (complexidade alta, não testa as hipóteses do MVP e aumenta a responsabilidade sobre dados pessoais) |

### Por que essa decisão

- O link `wa.me/55...` fica visível no HTML. Número pessoal em página pública é risco real de spam e de perda da conta principal.
- O chip dedicado separa o projeto da vida pessoal e pode ser descartado se necessário.
- O link de mensagem do WhatsApp Business reduz a exposição do número a bots que varrem páginas.
- O chat in-app fica para uma eventual **Etapa 6**, depois da validação da tese, preferencialmente com a WhatsApp Cloud API oficial.

---

## 🚧 O que o chip bloqueia (e o que não bloqueia)

Para o **protótipo do desafio**, o chip **não é bloqueio**. A publicação pode ser feita com um link de WhatsApp de demonstração, deixando claro no README que se trata de um protótipo.

O chip continua necessário apenas para a fase de **operação real**, quando o objetivo for testar com clientes de verdade:

- Atendimento a clientes reais em produção.
- Teste com as 15 a 20 famílias da meta do piloto.
- Coleta de evidências reais de conversão (lead → orçamento → compra).

---

## 🛠️ O que pode ser feito agora (sem chip)

### 1. Construir o MVP no Lovable
- Colar o mega prompt em [`03-mega-prompt-lovable.md`](./03-mega-prompt-lovable.md) usando o modo **Plan**.
- Pedir que o link do WhatsApp fique em **um único ponto configurável** (constante ou variável de ambiente), para trocar uma vez só quando o chip chegar.
- Manter o placeholder atual até a definição do link definitivo.

### 2. Testar o fluxo em preview privado
- Usar o preview do Lovable (não publicado) para validar formulário, salvamento no banco e painel `/admin`.
- Se precisar testar o redirecionamento para o WhatsApp, use um número de teste **apenas em ambiente privado** e remova antes de qualquer publicação.
- Percorrer todos os status do lead: `Novo Lead` → `Em Cotação` → `Orçamento Enviado` → `Fechado` / `Cancelado`.

### 3. Fechar o conteúdo do produto
- Definir os itens exatos de cada kit-base (Casal, Família Pequena, Família Grande).
- Revisar textos da landing page, planos e mensagens padrão de WhatsApp.
- Definir o que o operador faz manualmente na cotação (roteiro de 2 a 3 atacadões).

### 4. Definir critérios de sucesso e roteiro de teste
- Métricas: leads preenchidos, cotações enviadas, compras fechadas, recompra no mês seguinte, interesse no Plano Pro.
- Roteiro de teste com uma pessoa real, mesmo que seja alguém próximo, para encontrar falhas de usabilidade.

### 5. Preparar o repositório e o README
- Criar o repositório no GitHub (pode começar privado e abrir depois).
- Preparar a seção de correções aplicadas e a estrutura para receber URL e prints.
- Garantir que nenhuma chave, token ou senha seja versionada.

### 6. Rodar a revisão de segurança do Lovable
- Verificar permissões do `/admin`, exposição de dados e variáveis sensíveis.
- Confirmar que o formulário não coleta mais dados do que o necessário.

### 7. Preparar evidências visuais
- Capturar prints do preview: landing, formulário preenchido, confirmação e as 4 abas do painel.
- Guardar os prints em `docs/assets/` para usar no README depois.

---

## 📋 Checklist de execução

### Entrega do protótipo (foco do desafio)

- [ ] Revisar o mega prompt e marcar o ponto único de configuração do WhatsApp
- [ ] Construir o protótipo no Lovable em modo Plan
- [ ] Testar o fluxo completo em preview privado
- [ ] Definir kits-base e textos finais
- [ ] Criar repositório no GitHub
- [ ] Rodar revisão de segurança do Lovable
- [ ] Capturar prints do preview
- [ ] Publicar o protótipo com link de WhatsApp de demonstração
- [ ] Preencher o README com URL, correções e prints

### Fase de operação real (depois do desafio)

- [ ] Comprar e ativar o chip dedicado
- [ ] Gerar o link de mensagem no WhatsApp Business
- [ ] Trocar o link no ponto único de configuração
- [ ] Testar com clientes reais
- [ ] Coletar evidências de conversão

---

## ⚠️ Cuidados

- **Nunca** publique o MVP com o número pessoal, nem temporariamente.
- Não versione chaves (incluindo a do Resend, se for usar).
- Inclua um aviso simples de privacidade no formulário: quais dados são coletados e para quê.
- Se usar um número de teste no preview, confirme que ele foi removido antes do deploy.
