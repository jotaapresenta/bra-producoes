// Vercel Serverless Function: BRA Showcase Premium API
export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST,PUT,DELETE');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=3600');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Initial Curated Showcase Items (Static Backup / Standalone)
  const defaultShowcase = [
    {
      id: 'showcase-1',
      title: 'Posicionamento de Luxo & Percepção de Valor',
      category: 'Branding Cinematográfico',
      type: 'REELS',
      media_type: 'gradient_dark',
      media_url: 'gradient-1',
      caption: 'Como construímos autoridade visual para marcas premium. O posicionamento começa na percepção de valor. #Branding #Sofisticação #BRA',
      views: '45.2K',
      likes: '3.4K',
      comments: '124',
      created_at: new Date().toISOString()
    },
    {
      id: 'showcase-2',
      title: 'Experiência de Marca Memorável',
      category: 'Produção Audiovisual',
      type: 'REELS',
      media_type: 'gradient_emerald',
      media_url: 'gradient-2',
      caption: 'Desejo de marca: Não venda apenas o produto, venda a experiência. As marcas mais lembradas do futuro são as que contam as melhores histórias.',
      views: '32.1K',
      likes: '2.8K',
      comments: '98',
      created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'showcase-3',
      title: 'Bastidores de Autoridade Corporativa',
      category: 'Direção Criativa',
      type: 'POST',
      media_type: 'gradient_purple',
      media_url: 'gradient-3',
      caption: 'Bastidores de uma produção cinematográfica premium da BRA. Atenção milimétrica a cada detalhe de iluminação, enquadramento e conceito.',
      views: '18.9K',
      likes: '1.5K',
      comments: '47',
      created_at: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: 'showcase-4',
      title: 'Comunicação Inteligente BRA',
      category: 'Estratégia & IA',
      type: 'REELS',
      media_type: 'gradient_pink',
      media_url: 'gradient-4',
      caption: 'Sua marca é inesquecível? Descubra o método de comunicação inteligente e aceleração de valor percebido do BRA Produções.',
      views: '51.4K',
      likes: '4.2K',
      comments: '215',
      created_at: new Date(Date.now() - 259200000).toISOString()
    }
  ];

  // Optional Supabase cloud fetching if env configured
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseKey && supabaseUrl !== 'https://YOUR_SUPABASE_PROJECT_ID.supabase.co') {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/showcase_items?select=*&order=sort_order.asc`, {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`
        }
      });
      if (response.ok) {
        const items = await response.json();
        if (Array.isArray(items) && items.length > 0) {
          return res.status(200).json(items);
        }
      }
    } catch (err) {
      console.warn('[Vercel API Showcase Supabase Warning]', err);
    }
  }

  return res.status(200).json(defaultShowcase);
}
