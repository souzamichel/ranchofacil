# Plano do MVP RanchoFácil

## Objetivo

Criar uma aplicação web mobile-first, em Português (Brasil), para receber listas de rancho em Foz do Iguaçu, organizar cotações e clientes e automatizar os lembretes de recompra do Plano Pro pelo WhatsApp. O MVP registrará o interesse nos planos, sem checkout, cobrança, integração com preços de mercados ou contas para clientes.

## 1. Página pública e montagem do rancho

- Construir a página inicial com a identidade definida: verde `#16A34A` para ações, laranja `#F97316` para ofertas, fundo `#F8FAFC` e texto `#1E293B`.
- Criar uma imagem original e acolhedora de compras de mercado/entrega para a abertura, além de ícones consistentes; não usar imagens provisórias.
- Apresentar o título e a proposta informados no brief, o CTA com rolagem até o formulário, os públicos atendidos e os três passos do serviço.
- Exibir os planos Grátis e Pro com os limites e o preço de R$ 19,90/mês, deixando claro que a seleção registra interesse e não contrata nem cobra.
- Implementar o formulário com nome completo, WhatsApp, bairro, plano e kit-base: Casal, Família Pequena, Família Grande ou Lista Personalizada.
- Pré-preencher cada kit com itens essenciais, quantidades e unidades. Permitir incluir, remover e editar itens, além de registrar observações e marcas preferidas por item.
- Para o Plano Pro, oferecer a opção de lista recorrente e um consentimento específico para receber lembretes automáticos pelo WhatsApp; não enviar lembretes a quem não consentir.
- Validar os dados no navegador e no servidor, normalizar o telefone e limitar os tamanhos dos textos e das quantidades.
- Salvar cada envio como `Novo Lead`, mostrar uma confirmação clara e manter a lista disponível para o visitante revisar.
- Gerar o botão “Enviar Lista no WhatsApp” com mensagem formatada para `5545988887777`, usando o número real informado com o DDI do Brasil.
- Além do painel, enviar uma notificação por e-mail ao proprietário do projeto, no endereço usado para entrar na Lovable, sem exigir domínio de e-mail próprio.

## 2. Acesso e painel administrativo

- Criar `/login` com e-mail/senha, Google e Lovable; habilitar os provedores necessários e incluir recuperação e redefinição de senha em rota pública.
- Criar perfis administrativos com nome de exibição e avatar, este armazenado em área privada do Lovable Cloud.
- Manter os papéis separados dos perfis. Uma conta autenticada sem o papel `admin` não acessa dados nem operações do painel.
- Proteger `/admin` no cliente e nas operações do servidor, com quatro abas adaptadas para telas pequenas e grandes:
  - **Leads / Cotações:** lista mais recente primeiro, busca e filtros, detalhes do cliente e dos itens, seleção de status, abertura da conversa no WhatsApp e conversão em cliente.
  - **Clientes:** dados cadastrais, plano, consentimento, lista recorrente e histórico de pedidos; ação para reutilizar a última lista em um novo pedido.
  - **Entregas:** agendamento com data, endereço completo, bairro, mercado parceiro e status `Agendada`, `Em Rota` ou `Entregue`; registrar o momento da entrega.
  - **Lembretes:** data prevista, cliente, pedido de origem, consentimento e situação do envio; permitir abrir o WhatsApp manualmente quando o envio automático ainda não estiver disponível ou tiver falhado.
- Preservar a ligação entre lead, cliente, pedidos e entregas durante a conversão, sem duplicar o histórico.

## 3. Lembretes automáticos pelo WhatsApp

- Conectar uma conta WhatsApp Business para que a aplicação envie e receba mensagens; links `wa.me` continuarão sendo usados nas ações manuais.
- Criar e enviar para análise da Meta um modelo de mensagem de recompra. O modelo precisa estar aprovado antes do primeiro envio automático; a análise pode levar até 48 horas.
- Informar no painel quando a conexão ou o modelo ainda estiver pendente. Como o lembrete de recompra é uma mensagem de marketing iniciada pela empresa, seu envio pela Meta é pago.
- Executar diariamente uma rotina no Lovable Cloud que localize a última entrega concluída de cada cliente Pro com consentimento e gere um lembrete 25 dias depois, sem duplicar lembretes já criados.
- Enviar o modelo aprovado, guardar o identificador retornado pela Meta e acompanhar os estados `accepted`, `sent`, `delivered`, `read` e `failed` sem permitir que um estado antigo sobrescreva um mais recente.
- Criar o receptor assinado em `POST /api/public/whatsapp/webhook`, guardar cada evento recebido antes de processá-lo, deduplicar entregas e reconciliar confirmações que cheguem antes ou depois do registro de saída.
- Manter falhas e processamentos pendentes recuperáveis, com nova tentativa segura e erro visível ao administrador.
- Antes de selecionar este projeto como destino das mensagens recebidas, verificar se a conexão já atende outro projeto; a mudança redireciona os eventos e só será feita após ciência do usuário.

## 4. Dados e segurança

Ativar o Lovable Cloud e criar a estrutura por migrações:

- `profiles`: identificador do usuário, nome de exibição e avatar; criado automaticamente no cadastro.
- `user_roles`: papéis separados, com função segura `has_role` para autorização.
- `quote_requests`: dados do lead, bairro, plano de interesse, kit, recorrência, consentimento, status e cliente convertido.
- `quote_request_items`: produto, quantidade, unidade e observações de cada pedido.
- `customers`: dados do cliente convertido, plano, endereço, recorrência e consentimento.
- `deliveries`: pedido, cliente, data, endereço, mercado parceiro, status e conclusão.
- `reminders`: cliente, entrega de origem, data prevista, estado e último erro.
- `whatsapp_outbound_messages`: mensagem enviada, identificador da Meta, estado e histórico de confirmações.
- `whatsapp_webhook_events`: caixa de entrada durável dos eventos recebidos, com deduplicação e situação de processamento.

Aplicar estas regras:

- RLS ativa em todas as tabelas; visitantes não podem ler, alterar ou excluir leads, clientes ou mensagens.
- Envio público validado no servidor, com inserção limitada e sem retorno de dados privados.
- Todas as leituras e alterações administrativas verificam autenticação e `admin` no servidor e nas políticas.
- Avatares e credenciais do WhatsApp permanecem fora do código público; chamadas à Meta passam somente pelo conector no servidor.
- Validar entradas com esquemas compartilháveis e parâmetros tipados, sem SQL fornecido pelo usuário.

## 5. Ordem de implementação

1. Criar a aplicação web, ativar o Lovable Cloud e estabelecer tema, navegação e componentes visuais.
2. Criar tabelas, políticas, autenticação, perfis e papéis; preparar o primeiro administrador sem conceder acesso automático a novas contas.
3. Construir a página pública, kits editáveis, persistência do lead, notificação ao proprietário e mensagem manual de WhatsApp.
4. Construir as quatro abas, conversão de leads, histórico, reutilização de listas e gestão de entregas.
5. Conectar o WhatsApp Business, implantar o receptor, cadastrar o modelo de recompra e implantar a rotina diária e o acompanhamento de envios.
6. Revisar responsividade, acessibilidade, estados vazios, erros e textos, concluindo com os testes de ponta a ponta.

## 6. Verificação e critérios de aceite

- Enviar um pedido de teste pela página pública, confirmar a linha salva e o e-mail ao proprietário e remover somente esse registro de teste depois da verificação.
- Conferir se todos os kits preenchem e editam corretamente a lista e se o link manual abre o número certo com os dados formatados.
- Testar celular e desktop, validações, envio repetido, ausência de consentimento e comportamento sem conexão com o WhatsApp.
- Confirmar que visitante e usuário sem papel não acessam `/admin` nem seus dados; testar login, perfil, avatar e cada mudança de status como administrador.
- Converter um lead, reutilizar sua lista e agendar/concluir uma entrega preservando todo o histórico.
- Testar a regra de 25 dias e a prevenção de duplicidade com casos automatizados.
- Com a conexão e o modelo aprovados, enviar um lembrete para um número de teste, verificar o identificador de saída e um evento assinado persistido no receptor. Só considerar a entrega confirmada quando o retorno correspondente da Meta for recebido.
- Registrar como pendências, sem simular sucesso, qualquer conexão, aprovação de modelo ou confirmação de entrega que ainda não tiver sido concluída.
