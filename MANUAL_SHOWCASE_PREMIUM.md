# 🎬 MANUAL DA VITRINE PREMIUM (SHOWCASE) - BRA PRODUÇÕES

**Módulo**: Vitrine Audivisual Administrável  
**Objetivo**: Gerenciar as mídias da vitrine de autoridade na Landing Page, substituindo 100% as APIs externas de redes sociais por conteúdo otimizado e estático.

---

## 1. Conceito e Independência

A **Vitrine Premium (Showcase)** foi desenvolvida para exibir produções de alta qualidade da BRA sem depender da API do Instagram, evitando travamentos, limites de requisições ou bloqueios de terceiros.

---

## 2. Tipos de Mídia Suportados

- 📹 **Vídeos MP4 Diretos**: Arquivos de vídeo hospedados em servidor de alta velocidade ou Vercel Blob/Cloudinary (`media_type: video_mp4`).
- 🔴 **YouTube Embed**: Links ou IDs de vídeos no YouTube.
- 🔵 **Vimeo Embed**: Vídeos cinematográficos hospedados no Vimeo.
- 🖼️ **Imagens HD**: Fotos de ensaios e produções corporativas.
- 🎞️ **GIFs Animados**: Demonstrações visuais rápidas.
- 🎨 **Gradientes Estilizados BRA**: Gradientes visuais desenvolvidos com a paleta da marca.

---

## 3. Como Adicionar ou Editar uma Mídia na Vitrine

1. Acesse o Painel Central do Administrador e clique em **"Gestão da Vitrine Premium (Showcase)"** (ou acesse `#showcase`).
2. Clique no botão **"Adicionar Nova Mídia"**.
3. Preencha os campos:
   - **Título do Item**: Ex: *Posicionamento Cinematográfico de Luxo*
   - **Categoria**: Ex: *Branding Cinematográfico*
   - **Tipo de Mídia**: Selecione no menu (MP4, YouTube, Vimeo, Imagem, Gradiente).
   - **URL da Mídia**: Cole o link direto do arquivo ou o código da mídia.
   - **Descrição / Legenda**: Texto de posicionamento de valor.
4. Clique em **"Salvar na Vitrine Premium"**.

---

## 4. Otimização e Performance (Lazy Loading)

Todas as mídias inseridas na vitrine utilizam **carregamento sob demanda (lazy loading)** e pré-carregamento leve (`preload="metadata"`), garantindo que a página inicial continue abrindo em menos de 1 segundo mesmo com vídeos MP4 ativos.
