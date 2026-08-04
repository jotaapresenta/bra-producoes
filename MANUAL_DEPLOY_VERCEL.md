# 🚀 MANUAL DE DEPLOY NA VERCEL & CONFIGURAÇÃO DE DOMÍNIO - BRA PRODUÇÕES

**Domínio Principal**: `braproducoes.com.br`  
**Subdomínio WWW**: `www.braproducoes.com.br`  
**Plataforma de Hospedagem**: Vercel Serverless Platform

---

## 1. Pré-Requisitos para Deploy

- Conta ativa na Vercel ([vercel.com](https://vercel.com)).
- Repositório Git conectado (GitHub / GitLab / Bitbucket) ou CLI Vercel.
- Acesso ao painel do registrador do domínio `braproducoes.com.br` (Registro.br ou similar).

---

## 2. Passo a Passo do Deploy na Vercel

1. Acesse o painel da Vercel e clique em **Add New Project**.
2. Selecione a pasta ou o repositório do projeto **`bra-producoes`**.
3. Em **Framework Preset**, selecione **Vite**.
4. Em **Build and Output Settings**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Em **Environment Variables**, adicione as seguintes chaves (copie de `.env.production`):
   - `VITE_SUPABASE_URL`: URL da sua instância Supabase.
   - `VITE_SUPABASE_ANON_KEY`: Chave anônima de API do Supabase.
   - `VITE_WHATSAPP_NUMBER`: `5527992770009`
6. Clique em **Deploy**. O build Vite levará menos de 1 minuto.

---

## 3. Configuração do Domínio `braproducoes.com.br`

Após o deploy concluído na Vercel:

1. No projeto da Vercel, navegue para **Settings** ➔ **Domains**.
2. Adicione os dois domínios:
   - `braproducoes.com.br`
   - `www.braproducoes.com.br`

---

## 4. Tabela de Registros DNS Obrigatórios

Acesse o painel do seu provedor de domínio (ex: Registro.br) e adicione os seguintes apontamentos:

| Tipo | Nome (Host) | Valor (Destino) | TTL | Função |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` (ou vazio) | `76.76.21.21` | `3600` | Aponta a raiz do domínio para a CDN global da Vercel. |
| **CNAME** | `www` | `cname.vercel-dns.com.` | `3600` | Redireciona o subdomínio www para o servidor Vercel. |

---

## 5. Verificação de SSL e HTTPS

- A Vercel gera e renova o **Certificado SSL Let's Encrypt** de forma 100% automática.
- Todas as requisições HTTP serão automaticamente forçadas para HTTPS através dos cabeçalhos configurados no `vercel.json`.
