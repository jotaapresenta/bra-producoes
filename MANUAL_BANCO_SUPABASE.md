# 🗄️ MANUAL DO BANCO DE DADOS SUPABASE (POSTGRESQL) - BRA PRODUÇÕES

**Tecnologia**: Supabase PostgreSQL + REST API (PostgREST)  
**Arquivo de Migração**: `supabase_schema.sql`

---

## 1. O que é o Supabase?

O **Supabase** é a infraestrutura de banco de dados SQL na nuvem do BRA Produções. Ele substitui o banco de dados SQLite local, garantindo que nenhum lead, qualificação ou item da vitrine seja perdido quando a aplicação for fechada ou reimplantada.

---

## 2. Como Configurar o Banco em 3 Passos

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e crie um novo projeto com o nome `bra-producoes`.
2. Acesse o menu **SQL Editor** no painel do Supabase.
3. Copie o conteúdo do arquivo [`supabase_schema.sql`](file:///c:/Users/JP/OneDrive/Desktop/antigravity/Automação%20Fofotenimento/bra-producoes/supabase_schema.sql), cole no editor SQL e clique em **Run**.

---

## 3. Estrutura das Tabelas

### Tabela 1: `public.leads`
Armazena todas as respostas do formulário de diagnóstico da Landing Page.

- `id`: Identificador único (`lead_...`).
- `name`: Nome do responsável.
- `company`: Nome da empresa.
- `segment`: Segmento de atuação.
- `instagram`: Perfil no Instagram.
- `whatsapp`: Número do WhatsApp.
- `revenue`: Faixa de faturamento mensal.
- `experience`: Experiência BRA desejada (*BRA ONE, BRA AUTHORITY, BRA PREMIUM, BRA SIGNATURE*).
- `challenge`: Maior desafio de marca.
- `result`: Resultado buscado.
- `status`: Fase no CRM (`new`, `contacted`, `qualified`, `proposal`, `closed`, `lost`).
- `created_at`: Data e hora da captação.

### Tabela 2: `public.showcase_items`
Armazena a coleção de mídias exibidas na Vitrine Premium BRA.

- `id`: Código da mídia (`showcase-...`).
- `title`: Título do projeto.
- `category`: Categoria visual.
- `media_type`: Formato (`video_mp4`, `youtube`, `vimeo`, `image`, `gif`, `gradient_dark`, etc.).
- `media_url`: URL do arquivo ou gradiente.
- `caption`: Legenda descritiva.
- `sort_order`: Ordem de exibição.
- `is_active`: Status de exibição pública.

---

## 4. Fallback Automático (Resiliência)

Se o Supabase não estiver configurado ou estiver temporariamente inatingível, a aplicação aciona seu **módulo de fallback**, garantindo o funcionamento do site e salvando dados localmente no navegador (`localStorage`) para posterior sincronização.
