# 💼 MANUAL DO CRM E GESTÃO DE LEADS - BRA PRODUÇÕES

**Sistema**: BRA-EOS CRM Module  
**Objetivo**: Orientar a equipe comercial no gerenciamento de leads, movimentação no funil de vendas e contato via WhatsApp.

---

## 1. O que é o CRM da BRA Produções?

O **CRM (Customer Relationship Management)** é a máquina comercial da BRA. Toda empresa que preenche a solicitação de diagnóstico gratuito no site tem seus dados coletados e apresentados no CRM.

---

## 2. Fases do Funil de Vendas

Cada lead capturado passa pelas seguintes etapas:

| Status | Sigla Visual | Significado Operacional | Ação Recomendada |
| :--- | :--- | :--- | :--- |
| **Novo Lead** | 🔵 `new` | Lead acabou de enviar o formulário no site. | Iniciar abordagem no WhatsApp em até 15 minutos. |
| **Em Contato** | 🟡 `contacted` | Diálogo iniciado via WhatsApp pela equipe BRA. | Identificar dores e agendar reunião de diagnóstico. |
| **Qualificado** | 🟢 `qualified` | Empresa possui faturamento e perfil ideal BRA. | Preparar proposta de Experiência (ONE/AUTHORITY/PREMIUM). |
| **Proposta Enviada** | 🟣 `proposal` | Apresentação comercial cinematográfica enviada. | Acompanhar decisão e tirar dúvidas da diretoria. |
| **Fechado** | 🟢 `closed` | Contrato assinado e pagamento confirmado. | Iniciar onboarding e produção audiovisual. |
| **Perdido** | 🔴 `lost` | Lead sem perfil ou orçamento no momento. | Arquivar para nutrir com conteúdos futuros. |

---

## 3. Como Entrar em Contato com um Lead em 1-Clique

No CRM, ao lado de cada cliente na tabela, há dois botões de ação:

1. 👁️ **Ícone Olho (Ver Ficha)**: Abre um modal com a ficha completa contendo:
   - Empresa, Segmento, Instagram
   - Faturamento Mensal Estimado
   - Experiência Selecionada (*BRA ONE, BRA AUTHORITY, BRA PREMIUM, BRA SIGNATURE*)
   - Maior Desafio de Marca e Resultado Desejado
2. 💬 **Ícone WhatsApp (Verde)**: Abre uma conversa direta no WhatsApp Web/App com a mensagem pré-formatada com o nome e empresa do cliente.

---

## 4. Como Alterar a Fase do Cliente no Funil

1. Acesse `#crm` ou clique em **"Abrir CRM de Leads"** no Admin Hub.
2. Na coluna **Status no Funil**, clique no menu suspenso (dropdown) do cliente desejado.
3. Selecione a nova fase. A alteração é salva **imediatamente** no Supabase Cloud PostgreSQL e no banco local.
