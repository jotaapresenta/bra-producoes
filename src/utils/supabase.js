// BRA Produções - Supabase Cloud Database Client & Helper Utility

const getSupabaseConfig = () => {
  const url = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SUPABASE_URL : (process.env.VITE_SUPABASE_URL || '');
  const key = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SUPABASE_ANON_KEY : (process.env.VITE_SUPABASE_ANON_KEY || '');
  return { url, key, isConfigured: Boolean(url && key && url !== 'https://YOUR_SUPABASE_PROJECT_ID.supabase.co') };
};

export const supabaseClient = {
  isConfigured: () => getSupabaseConfig().isConfigured,

  /**
   * Generic PostgREST fetch wrapper
   */
  request: async (table, options = {}) => {
    const { url, key, isConfigured } = getSupabaseConfig();
    if (!isConfigured) return null;

    const { method = 'GET', body, queryParams = '', headers = {} } = options;
    const endpoint = `${url}/rest/v1/${table}${queryParams ? `?${queryParams}` : ''}`;

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'apikey': key,
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'Prefer': method === 'POST' ? 'return=representation' : 'return=minimal',
          ...headers
        },
        body: body ? JSON.stringify(body) : undefined
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`[Supabase Error ${response.status}]`, errorText);
        return null;
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      return true;
    } catch (err) {
      console.warn('[Supabase Network/Fetch Exception]', err);
      return null;
    }
  },

  // Leads DB Methods
  getLeads: async () => {
    return await supabaseClient.request('leads', {
      method: 'GET',
      queryParams: 'select=*&order=created_at.desc'
    });
  },

  insertLead: async (leadData) => {
    const records = await supabaseClient.request('leads', {
      method: 'POST',
      body: {
        name: leadData.name,
        company: leadData.company || null,
        segment: leadData.segment || null,
        instagram: leadData.instagram || null,
        whatsapp: leadData.whatsapp,
        revenue: leadData.revenue || null,
        objective: leadData.objective || null,
        budget: leadData.budget || null,
        challenge: leadData.challenge || null,
        result: leadData.result || null,
        experience: leadData.experience || 'BRA ONE',
        status: leadData.status || 'new',
        created_at: new Date().toISOString()
      }
    });
    return Array.isArray(records) && records.length > 0 ? records[0] : records;
  },

  updateLeadStatus: async (leadId, newStatus) => {
    return await supabaseClient.request('leads', {
      method: 'PATCH',
      queryParams: `id=eq.${leadId}`,
      body: { status: newStatus, updated_at: new Date().toISOString() }
    });
  },

  // Showcase Items DB Methods
  getShowcaseItems: async () => {
    return await supabaseClient.request('showcase_items', {
      method: 'GET',
      queryParams: 'select=*&order=sort_order.asc'
    });
  },

  upsertShowcaseItem: async (itemData) => {
    return await supabaseClient.request('showcase_items', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
      body: itemData
    });
  },

  deleteShowcaseItem: async (id) => {
    return await supabaseClient.request('showcase_items', {
      method: 'DELETE',
      queryParams: `id=eq.${id}`
    });
  }
};
