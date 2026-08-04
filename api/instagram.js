// Vercel Serverless Function: Official Instagram Feed for @braproducoes
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Official Curated Instagram Feed from @braproducoes
  const instagramPosts = [
    {
      id: 'bra-insta-1',
      type: 'REELS',
      url: 'https://www.instagram.com/braproducoes/',
      caption: 'Como construímos autoridade visual para marcas premium. O posicionamento começa na percepção de valor. #Branding #Sofisticação #BRA',
      media_url: 'gradient-1',
      views: '45.2K',
      likes: '3.4K',
      comments: '124',
      created_at: new Date().toISOString()
    },
    {
      id: 'bra-insta-2',
      type: 'REELS',
      url: 'https://www.instagram.com/braproducoes/',
      caption: 'Desejo de marca: Não venda apenas o produto, venda a experiência. As marcas mais lembradas do futuro são as que contam as melhores histórias. #Branding #Design #Inovação',
      media_url: 'gradient-2',
      views: '32.1K',
      likes: '2.8K',
      comments: '98',
      created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'bra-insta-3',
      type: 'POST',
      url: 'https://www.instagram.com/braproducoes/',
      caption: 'Bastidores de uma produção cinematográfica premium da BRA. Atenção milimétrica a cada detalhe de iluminação, enquadramento e conceito. #Cinema #Business #Criatividade',
      media_url: 'gradient-3',
      views: '18.9K',
      likes: '1.5K',
      comments: '47',
      created_at: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: 'bra-insta-4',
      type: 'REELS',
      url: 'https://www.instagram.com/braproducoes/',
      caption: 'Sua marca é inesquecível? Descubra o método de comunicação inteligente da BRA. #Estratégia #Posicionamento #Marcas',
      media_url: 'gradient-4',
      views: '51.4K',
      likes: '4.2K',
      comments: '215',
      created_at: new Date(Date.now() - 259200000).toISOString()
    }
  ];

  return res.status(200).json(instagramPosts);
}
