-- ===================================================================
-- SCRIPT DE SCHEMA E MIGRACAO DO BANCO DE DADOS SUPABASE (POSTGRESQL)
-- PROJETO: BRA PRODUCOES (BRA-EOS)
-- DOMINIO: braproducoes.com.br
-- ===================================================================

-- 1. Habilitar extensões recomendadas
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabela de Leads e Qualificações de Diagnóstico
CREATE TABLE IF NOT EXISTS public.leads (
    id VARCHAR(100) PRIMARY KEY DEFAULT ('lead_' || extract(epoch from now())::bigint || '_' || floor(random() * 1000)::text),
    name VARCHAR(255) NOT NULL,
    company VARCHAR(255),
    segment VARCHAR(255),
    instagram VARCHAR(255),
    whatsapp VARCHAR(100) NOT NULL,
    revenue VARCHAR(100),
    objective TEXT,
    budget VARCHAR(100),
    challenge TEXT,
    result TEXT,
    experience VARCHAR(100) DEFAULT 'BRA ONE',
    status VARCHAR(50) DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'proposal', 'closed', 'lost'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para busca rápida de Leads no CRM
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_whatsapp ON public.leads (whatsapp);

-- 3. Tabela da Vitrine Premium (Showcase Items)
CREATE TABLE IF NOT EXISTS public.showcase_items (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    media_type VARCHAR(50) NOT NULL DEFAULT 'video_mp4', -- 'video_mp4', 'youtube', 'vimeo', 'image', 'gif'
    media_url TEXT NOT NULL,
    poster_url TEXT,
    description TEXT,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    views_count INT DEFAULT 0,
    likes_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para ordenação da Vitrine
CREATE INDEX IF NOT EXISTS idx_showcase_sort ON public.showcase_items (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_showcase_active ON public.showcase_items (is_active);

-- 4. Habilitar Row Level Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.showcase_items ENABLE ROW LEVEL SECURITY;

-- 5. Políticas RLS de Segurança (Permissões de Acesso)

-- Permissão para criação pública de Leads via formulário da Landing Page
CREATE POLICY "Permitir inserção pública de leads" 
ON public.leads FOR INSERT 
WITH CHECK (true);

-- Permissão para leitura/atualização de leads (API Service Role & Anon com API Key)
CREATE POLICY "Permitir leitura pública/anon de leads" 
ON public.leads FOR SELECT 
USING (true);

CREATE POLICY "Permitir atualização de leads" 
ON public.leads FOR UPDATE 
USING (true);

-- Permissão pública para leitura de itens ativos da Vitrine Premium
CREATE POLICY "Permitir leitura publica da vitrine" 
ON public.showcase_items FOR SELECT 
USING (true);

-- Permissão para alteração da vitrine (Admin Hub / API)
CREATE POLICY "Permitir gestão completa da vitrine" 
ON public.showcase_items FOR ALL 
USING (true);

-- 6. Inserção Inicial de Dados da Vitrine Premium BRA
INSERT INTO public.showcase_items (id, title, category, media_type, media_url, poster_url, description, sort_order, is_active, views_count, likes_count)
VALUES 
('showcase-1', 'Posicionamento de Luxo & Percepção de Valor', 'Branding Cinematográfico', 'gradient_dark', 'linear-gradient(135deg, #09090e 0%, #1f1f2e 100%)', '', 'Como construímos autoridade visual absoluta para marcas que desejam cobrar pelo valor e não pelo preço.', 1, true, 45200, 3400),
('showcase-2', 'Experiência de Marca Memorável', 'Produção Audiovisual', 'gradient_emerald', 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(245,158,11,0.1) 100%)', '', 'Não venda apenas o produto, venda o desejo. As marcas do futuro são narradas com tom cinematográfico.', 2, true, 32100, 2800),
('showcase-3', 'Bastidores de Autoridade Corporativa', 'Direção Criativa', 'gradient_purple', 'linear-gradient(135deg, #050508 0%, #101018 100%)', '', 'Atenção milimétrica a cada detalhe de iluminação, enquadramento e conceito de comunicação inteligência.', 3, true, 18900, 1500),
('showcase-4', 'Comunicação Inteligente BRA', 'Estratégia & IA', 'gradient_pink', 'linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(139,92,246,0.1) 100%)', '', 'Sua empresa é inesquecível? Descubra o método de aceleração de valor percebido do BRA Produções.', 4, true, 51400, 4200)
ON CONFLICT (id) DO NOTHING;
