// BRA Standalone API Utility & Supabase Integration Bridge
import { supabaseClient } from './supabase';

const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return '';
};

const defaultShowcaseFeed = [
  {
    id: 'showcase-1',
    title: 'Posicionamento de Luxo & Percepção de Valor',
    category: 'Branding Cinematográfico',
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
    media_type: 'gradient_pink',
    media_url: 'gradient-4',
    caption: 'Sua marca é inesquecível? Descubra o método de comunicação inteligente e aceleração de valor percebido do BRA Produções.',
    views: '51.4K',
    likes: '4.2K',
    comments: '215',
    created_at: new Date(Date.now() - 259200000).toISOString()
  }
];

export const api = {
  // Showcase Vitrine Methods
  getShowcaseFeed: async () => {
    // 1. Try Supabase direct if configured
    if (supabaseClient.isConfigured()) {
      const dbItems = await supabaseClient.getShowcaseItems();
      if (Array.isArray(dbItems) && dbItems.length > 0) {
        return dbItems;
      }
    }

    // 2. Try Vercel API endpoint
    try {
      const response = await fetch(`${getBaseUrl()}/api/showcase`);
      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      console.warn('Showcase API unreachable, using static curated vitrine:', err);
    }

    // 3. Fallback to localStorage or default curated feed
    try {
      const localShowcase = localStorage.getItem('bra_showcase_items');
      if (localShowcase) {
        return JSON.parse(localShowcase);
      }
    } catch (e) {}

    return defaultShowcaseFeed;
  },

  // Save/Update Showcase Item (Admin Hub)
  saveShowcaseItem: async (item) => {
    if (supabaseClient.isConfigured()) {
      await supabaseClient.upsertShowcaseItem(item);
    }
    // Sincronizar em localStorage
    try {
      const currentFeed = await api.getShowcaseFeed();
      const existsIndex = currentFeed.findIndex(i => i.id === item.id);
      let updatedFeed = [];
      if (existsIndex >= 0) {
        updatedFeed = [...currentFeed];
        updatedFeed[existsIndex] = item;
      } else {
        updatedFeed = [item, ...currentFeed];
      }
      localStorage.setItem('bra_showcase_items', JSON.stringify(updatedFeed));
      return updatedFeed;
    } catch (e) {
      return [item, ...defaultShowcaseFeed];
    }
  },

  deleteShowcaseItem: async (id) => {
    if (supabaseClient.isConfigured()) {
      await supabaseClient.deleteShowcaseItem(id);
    }
    try {
      const currentFeed = await api.getShowcaseFeed();
      const updatedFeed = currentFeed.filter(i => i.id !== id);
      localStorage.setItem('bra_showcase_items', JSON.stringify(updatedFeed));
      return updatedFeed;
    } catch (e) {
      return defaultShowcaseFeed.filter(i => i.id !== id);
    }
  },

  // Lead Generation Methods
  createLead: async (leadData) => {
    // Attempt Supabase insert direct from client
    let cloudResult = null;
    if (supabaseClient.isConfigured()) {
      cloudResult = await supabaseClient.insertLead(leadData);
    }

    // Attempt Vercel API endpoint
    try {
      const response = await fetch(`${getBaseUrl()}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      });
      if (response.ok) {
        const resJson = await response.json();
        // Also save to localStorage for offline CRM visibility
        api.saveLocalLead({ ...leadData, id: resJson.leadId, status: 'new', created_at: new Date().toISOString() });
        return resJson;
      }
    } catch (err) {
      console.warn('Lead API submission offline, saving locally:', err);
    }

    // Fallback response for offline / local execution
    const newLead = {
      ...leadData,
      id: cloudResult?.id || ('local_' + Date.now()),
      status: 'new',
      created_at: new Date().toISOString()
    };
    api.saveLocalLead(newLead);

    return {
      success: true,
      leadId: newLead.id,
      message: 'Qualificação aceita com sucesso!'
    };
  },

  getLeads: async () => {
    if (supabaseClient.isConfigured()) {
      const dbLeads = await supabaseClient.getLeads();
      if (Array.isArray(dbLeads) && dbLeads.length > 0) {
        return dbLeads;
      }
    }
    // Fallback local storage leads
    try {
      const localLeads = localStorage.getItem('bra_crm_leads');
      if (localLeads) {
        return JSON.parse(localLeads);
      }
    } catch (e) {}
    return null;
  },

  saveLocalLead: (lead) => {
    try {
      const currentStr = localStorage.getItem('bra_crm_leads');
      const current = currentStr ? JSON.parse(currentStr) : [];
      const updated = [lead, ...current.filter(l => l.id !== lead.id)];
      localStorage.setItem('bra_crm_leads', JSON.stringify(updated));
    } catch (e) {}
  },

  updateLeadStatus: async (leadId, newStatus) => {
    if (supabaseClient.isConfigured()) {
      await supabaseClient.updateLeadStatus(leadId, newStatus);
    }
    try {
      const currentStr = localStorage.getItem('bra_crm_leads');
      if (currentStr) {
        const current = JSON.parse(currentStr);
        const updated = current.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
        localStorage.setItem('bra_crm_leads', JSON.stringify(updated));
      }
    } catch (e) {}
  },

  getImageUrl: (imagePath) => {
    if (!imagePath) return '';
    if (imagePath.startsWith('http') || imagePath.startsWith('data:')) return imagePath;
    return `${getBaseUrl()}${imagePath}`;
  }
};
