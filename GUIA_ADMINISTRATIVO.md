# 📖 Guia Visual Didático do Administrador - BRA Produções

Este guia foi elaborado especialmente para o administrador do **BRA Produções**, explicando de forma simples, didática e **sem jargões técnicos** como gerenciar e operar a máquina de aquisição de clientes.

---

## 1. O que é o CRM e qual sua importância?

O **CRM (Customer Relationship Management)** é o seu painel central de controle de vendas. 

Para a BRA Produções, ele serve para:
- Organizar todas as empresas que solicitaram o diagnóstico gratuito.
- Acompanhar em qual fase de negociação cada marca está.
- Manter o histórico de faturamento, desafios de marca e experiência BRA desejada (*BRA ONE, BRA AUTHORITY, BRA PREMIUM, BRA SIGNATURE*).

---

## 2. O que é o Banco de Dados e como os dados são salvos?

O **Banco de Dados** é o cofre digital do site. 

Toda vez que um visitante preenche a ficha de qualificação:
- As respostas são salvas instantaneamente no banco de dados.
- Ficam protegidas contra perda ou fechamento acidental de páginas.
- Ficam acessíveis no seu Painel Administrativo.

---

## 3. Onde chegam os leads? (Fluxo de Entrada)

Quando um cliente em potencial clica em **SOLICITAR DIAGNÓSTICO GRATUITO** e envia a ficha:

```text
[ Cliente preenche a ficha no site ]
                │
                ▼
1. O lead é salvo no Banco de Dados da BRA.
2. A tela confirma o envio e gera um botão de direcionamento para o WhatsApp da BRA (27 99277-0009).
3. Os sistemas de métricas (Google Analytics e Pixel da Meta) registram a conversão.
4. O lead aparece imediatamente na primeira linha da tabela do seu CRM.
```

---

## 4. Como alterar o status dos clientes no funil de vendas?

1. Dê 1 clique duplo no arquivo **`INICIAR_BRA_PRODUCOES.bat`** (ou digite `npm run bra`).
2. No Painel Central que abrir, clique em **"Abrir CRM de Leads"**.
3. Na tabela, localize a coluna **STATUS**.
4. Clique no menu da coluna e selecione a fase desejada:
   - 🔵 **Novo Lead**: Ficha recebida.
   - 🟡 **Em Contato**: Diálogo em andamento pelo WhatsApp.
   - 🟣 **Qualificado**: Empresa perfil ideal para a BRA.
   - 🟧 **Proposta Enviada**: Apresentação de Experiência enviada.
   - 🟢 **Fechado**: Contrato assinado!

---

## 5. Como testar o formulário inteligente?

1. No Painel Central, clique no botão **"Testar Formulário Inteligente"**.
2. Preencha informações de teste (ex: Nome: *Empresa Teste*, WhatsApp: *27 99999-9999*).
3. Envie a ficha.
4. Volte ao Painel Central e clique em **"Abrir CRM de Leads"** para confirmar que a sua entrada de teste já aparece no topo da lista.

---

## 6. Como colocar o projeto em produção na Vercel futuramente?

Quando desejar colocar o site no ar oficialmente no domínio **`braproducoes.com.br`**:

1. Acesse o site **[vercel.com](https://vercel.com)** e crie uma conta gratuita.
2. Clique em **Add New Project** e selecione a pasta do projeto `bra-producoes`.
3. Clique em **Deploy**. A Vercel construirá o site automaticamente.
4. Acesse as configurações da Vercel em **Domains** e digite `braproducoes.com.br`.
5. O site estará 100% no ar com SSL de alta segurança e velocidade máxima global.
