# 🏗️ ARQUITETURA FINAL E BLUEPRINT DO SISTEMA - BRA PRODUÇÕES (BRA-EOS)

**Domínio**: `braproducoes.com.br`  
**Versão**: Release 1.0.0  
**Stack**: React 18, Vite 5, Lucide React, Vercel Serverless Functions, Supabase PostgreSQL, Vanilla CSS Design System.

---

## 1. Visão de Arquitetura em Camadas

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                       CAMADA DE APRESENTAÇÃO (FRONTEND)                      │
│                                                                             │
│   [ Landing Page ]       [ Showcase Vitrine ]       [ Admin Hub & CRM ]     │
│  (Exp. Cinematográfica)    (MP4 / YouTube / Img)      (Gestão & Qualificação) │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CAMADA DE ROTEAMENTO E SERVIÇOS (API)                  │
│                                                                             │
│   Hash Router (#landing, #admin, #crm, #leads, #database, #showcase)        │
│   Vercel Serverless Functions (/api/leads, /api/showcase)                   │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                     CAMADA DE BANCO DE DADOS E RESILIÊNCIA                  │
│                                                                             │
│   [ Supabase Cloud PostgreSQL ]  ◄───────►  [ Standalone Fallback ]        │
│    (Tabelas: leads, showcase_items)          (localStorage + Memory Cache)  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Fluxograma de Captação e Conversão de Leads

```mermaid
graph TD
    A[Visitante Acessa braproducoes.com.br] --> B[Apresentação Cinematográfica & Révélations]
    B --> C[Vitrine Premium Showcase]
    C --> D[Formulário de Diagnóstico Gratuito]
    D -->|Validação de Campos Obrigatórios| E[Envio via api/leads.js]
    E --> F{Supabase Configurado?}
    F -- Sim --> G[Persiste no Supabase PostgreSQL]
    F -- Não --> H[Salva no Banco de Dados Local]
    G --> I[Gera Notificação e Redireciona para WhatsApp]
    H --> I
    I --> J[Lead Aparece Imediatamente no CRM de Vendas]
```

---

## 3. Blueprint do Banco de Dados (Entidade-Relacionamento)

```text
+------------------------------------+       +------------------------------------+
|               LEADS                |       |           SHOWCASE_ITEMS           |
+------------------------------------+       +------------------------------------+
| PK  id           VARCHAR(100)      |       | PK  id           VARCHAR(100)      |
|     name         VARCHAR(255)      |       |     title        VARCHAR(255)      |
|     company      VARCHAR(255)      |       |     category     VARCHAR(100)      |
|     segment      VARCHAR(255)      |       |     media_type   VARCHAR(50)       |
|     instagram    VARCHAR(255)      |       |     media_url    TEXT              |
|     whatsapp     VARCHAR(100)      |       |     poster_url   TEXT              |
|     revenue      VARCHAR(100)      |       |     caption      TEXT              |
|     experience   VARCHAR(100)      |       |     sort_order   INT                |
|     challenge    TEXT              |       |     is_active    BOOLEAN            |
|     result       TEXT              |       |     views_count  INT                |
|     status       VARCHAR(50)       |       |     likes_count  INT                |
|     created_at   TIMESTAMPTZ       |       |     created_at   TIMESTAMPTZ        |
+------------------------------------+       +------------------------------------+
```
