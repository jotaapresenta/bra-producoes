// Vercel Serverless Function: BRA Intelligent Lead Capture
export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const {
      name, company, segment, instagram, whatsapp,
      revenue, objective, budget, challenge, result, experience
    } = req.body || {};

    if (!name || !whatsapp) {
      return res.status(400).json({ error: 'Nome e WhatsApp são obrigatórios.' });
    }

    const leadId = 'lead_' + Date.now();
    const timestamp = new Date().toISOString();

    // Attempt cloud insertion into Supabase if configured
    const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

    let savedCloud = false;
    if (supabaseUrl && supabaseKey && supabaseUrl !== 'https://YOUR_SUPABASE_PROJECT_ID.supabase.co') {
      try {
        const cloudResponse = await fetch(`${supabaseUrl}/rest/v1/leads`, {
          method: 'POST',
          headers: {
            'apikey': supabaseKey,
            'Authorization': `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify({
            id: leadId,
            name,
            company: company || null,
            segment: segment || null,
            instagram: instagram || null,
            whatsapp,
            revenue: revenue || null,
            objective: objective || null,
            budget: budget || null,
            challenge: challenge || null,
            result: result || null,
            experience: experience || 'BRA ONE',
            status: 'new',
            created_at: timestamp
          })
        });

        if (cloudResponse.ok) {
          savedCloud = true;
        }
      } catch (cloudErr) {
        console.warn('[Vercel Lead API] Supabase Cloud Save Warning:', cloudErr);
      }
    }

    // Log captured lead structure for Vercel logs / integrations
    console.log('[BRA Lead Captured]', {
      id: leadId,
      timestamp,
      name,
      company: company || 'N/A',
      segment: segment || 'N/A',
      instagram: instagram || 'N/A',
      whatsapp,
      revenue: revenue || 'N/A',
      objective: objective || 'N/A',
      budget: budget || 'N/A',
      challenge: challenge || 'N/A',
      result: result || 'N/A',
      experience: experience || 'BRA ONE',
      cloudPersisted: savedCloud
    });

    return res.status(200).json({
      success: true,
      leadId,
      cloudPersisted: savedCloud,
      message: 'Lead capturado e qualificado com sucesso!',
      experience: experience || 'BRA ONE'
    });
  } catch (err) {
    console.error('Lead Capture Error:', err);
    return res.status(500).json({ error: 'Erro interno ao processar qualificação.' });
  }
}
