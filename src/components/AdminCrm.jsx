import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { supabaseClient } from '../utils/supabase';
import { 
  Users, 
  Search, 
  Filter, 
  Eye, 
  MessageSquare, 
  Trash2, 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  Briefcase,
  Database,
  Settings,
  X,
  Video,
  Plus,
  Edit,
  Play,
  Film,
  Sparkles
} from 'lucide-react';

export default function AdminCrm({ viewMode = 'crm', onBack }) {
  const [leads, setLeads] = useState([]);
  const [showcaseItems, setShowcaseItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);

  // Showcase Item Modal Form State
  const [showModalShowcase, setShowModalShowcase] = useState(false);
  const [editingShowcase, setEditingShowcase] = useState(null);
  const [showcaseForm, setShowcaseForm] = useState({
    id: '',
    title: '',
    category: 'Branding Cinematográfico',
    media_type: 'video_mp4',
    media_url: '',
    poster_url: '',
    caption: '',
    views: '10K',
    likes: '1.2K'
  });

  // Load data
  useEffect(() => {
    const loadAllData = async () => {
      // 1. Load Leads
      try {
        const fetchedLeads = await api.getLeads();
        if (fetchedLeads && fetchedLeads.length > 0) {
          setLeads(fetchedLeads);
        } else {
          const defaultLeads = [
            {
              id: 'lead-1',
              name: 'Carlos Eduardo',
              company: 'Grupo Vanguarda Imóveis',
              segment: 'Imobiliário de Alto Padrão',
              instagram: '@vanguardaimoveis',
              whatsapp: '27999991122',
              revenue: 'R$ 100k a R$ 500k',
              experience: 'BRA PREMIUM',
              challenge: 'Aumentar a percepção de valor dos empreendimentos de luxo.',
              result: 'Diferenciação completa perante a concorrência.',
              status: 'qualified',
              created_at: new Date().toISOString()
            },
            {
              id: 'lead-2',
              name: 'Fernanda Lima',
              company: 'Lumière Clínica Estética',
              segment: 'Saúde & Estética',
              instagram: '@lumiereestetica',
              whatsapp: '27998883344',
              revenue: 'R$ 50k a R$ 100k',
              experience: 'BRA AUTHORITY',
              challenge: 'Atrair clientes dispostos a pagar pelo valor do serviço e não pelo preço.',
              result: 'Posicionamento de autoridade e sofisticação visual.',
              status: 'contacted',
              created_at: new Date(Date.now() - 86400000).toISOString()
            }
          ];
          setLeads(defaultLeads);
        }
      } catch (err) {
        console.error('Error loading leads:', err);
      }

      // 2. Load Showcase Items
      try {
        const fetchedShowcase = await api.getShowcaseFeed();
        setShowcaseItems(fetchedShowcase || []);
      } catch (err) {
        console.error('Error loading showcase:', err);
      }
    };

    loadAllData();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    await api.updateLeadStatus(id, newStatus);
  };

  const handleSaveShowcase = async (e) => {
    e.preventDefault();
    if (!showcaseForm.title || !showcaseForm.media_url) {
      alert('Título e URL da Mídia são obrigatórios.');
      return;
    }

    const itemToSave = {
      ...showcaseForm,
      id: showcaseForm.id || ('showcase_' + Date.now()),
      created_at: showcaseForm.created_at || new Date().toISOString()
    };

    const updatedList = await api.saveShowcaseItem(itemToSave);
    setShowcaseItems(updatedList);
    setShowModalShowcase(false);
    setEditingShowcase(null);
    setShowcaseForm({
      id: '',
      title: '',
      category: 'Branding Cinematográfico',
      media_type: 'video_mp4',
      media_url: '',
      poster_url: '',
      caption: '',
      views: '10K',
      likes: '1.2K'
    });
  };

  const handleDeleteShowcase = async (id) => {
    if (confirm('Deseja realmente remover esta mídia da Vitrine Premium?')) {
      const updatedList = await api.deleteShowcaseItem(id);
      setShowcaseItems(updatedList);
    }
  };

  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.instagram.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="crm-root" style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: "'Inter', sans-serif",
      padding: '3rem 2rem'
    }}>
      <style>{`
        .crm-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
        }
        .btn-back {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ffffff;
          padding: 0.6rem 1.2rem;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        .btn-back:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        .crm-title-box {
          margin-bottom: 3rem;
        }
        .crm-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .metric-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 1.5rem;
        }
        .metric-label {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 0.5rem;
          display: block;
        }
        .metric-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #ffb800;
        }
        .controls-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .search-box {
          flex: 1;
          min-width: 250px;
          position: relative;
        }
        .search-input {
          width: 100%;
          padding: 0.8rem 1rem 0.8rem 2.8rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #fff;
          outline: none;
        }
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.4);
        }
        .filter-select {
          padding: 0.8rem 1.2rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          color: #fff;
          outline: none;
          cursor: pointer;
        }
        .leads-table-wrapper {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          overflow: hidden;
        }
        .leads-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .leads-table th {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.2rem 1.5rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.5);
          font-weight: 600;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .leads-table td {
          padding: 1.2rem 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          font-size: 0.9rem;
        }
        .btn-action-icon {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #fff;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-right: 8px;
          transition: background 0.2s;
        }
        .btn-action-icon:hover { background: rgba(255,184,0,0.2); color: #ffb800; }
        .btn-action-wa { background: rgba(34, 197, 94, 0.15); color: #4ade80; border-color: rgba(34, 197, 94, 0.3); }
        .btn-action-wa:hover { background: rgba(34, 197, 94, 0.3); }

        .showcase-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }
        .showcase-admin-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 1.5rem;
          position: relative;
        }
        .showcase-type-badge {
          background: rgba(255,184,0,0.15);
          color: #ffb800;
          padding: 0.3rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-block;
          margin-bottom: 0.8rem;
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          z-index: 1000;
        }
        .modal-card {
          background: #09090e;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 24px;
          max-width: 600px;
          width: 100%;
          padding: 2.5rem;
          position: relative;
        }
        .modal-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          color: rgba(255,255,255,0.5);
          cursor: pointer;
        }
        .detail-row {
          margin-bottom: 1.2rem;
        }
        .detail-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.3rem;
          display: block;
        }
        .detail-value {
          font-size: 1rem;
          color: #ffffff;
        }
        .form-input-admin {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          color: #fff;
          margin-bottom: 1rem;
          outline: none;
        }
      `}</style>

      <div className="crm-container">
        {/* Top Navigation */}
        <div className="top-nav">
          <button className="btn-back" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Voltar ao Painel Central</span>
          </button>
          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {supabaseClient.isConfigured() ? (
              <span style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Database size={14} /> Supabase PostgreSQL Ativo
              </span>
            ) : (
              <span>Modo Standalone (Armazenamento Local)</span>
            )}
          </span>
        </div>

        {/* View Header */}
        <div className="crm-title-box">
          <h1 className="crm-title">
            {viewMode === 'database' ? '🗄️ Visualizador de Banco de Dados' :
             viewMode === 'settings' ? '⚙️ Configurações do Projeto' :
             viewMode === 'showcase' ? '🎬 Gestão da Vitrine Premium (Showcase)' :
             '💼 Gestão de Leads (CRM)'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '0.5rem', fontWeight: 300 }}>
            {viewMode === 'database' ? 'Inspeção direta dos registros de qualificações sem linguagem técnica.' :
             viewMode === 'settings' ? 'Visualização dos parâmetros de contato e conexões ativas da marca BRA.' :
             viewMode === 'showcase' ? 'Adicione, edite ou altere mídias estáticas (MP4, YouTube, Vimeo, Imagens, GIFs) exibidas na Landing Page.' :
             'Gerencie os clientes potenciais qualificados da BRA e avance as fases do funil.'}
          </p>
        </div>

        {/* View Mode: SETTINGS */}
        {viewMode === 'settings' && (
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '2.5rem' }}>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.4rem', marginBottom: '1.5rem', color: '#ffb800' }}>Dados Oficiais da Marca</h3>
            <div className="detail-row"><span className="detail-label">Domínio Oficial:</span><span className="detail-value">braproducoes.com.br</span></div>
            <div className="detail-row"><span className="detail-label">WhatsApp de Atendimento:</span><span className="detail-value">+55 (27) 99277-0009</span></div>
            <div className="detail-row"><span className="detail-label">Instagram Oficial:</span><span className="detail-value">https://www.instagram.com/braproducoes/</span></div>
            <div className="detail-row"><span className="detail-label">Banco de Dados Cloud:</span><span className="detail-value" style={{ color: supabaseClient.isConfigured() ? '#34d399' : '#fbbf24' }}>{supabaseClient.isConfigured() ? 'Conectado (Supabase PostgreSQL)' : 'Modo Local (Configuração via .env)'}</span></div>
            <div className="detail-row"><span className="detail-label">Hospedagem & CDN:</span><span className="detail-value">Vercel Edge Network</span></div>
          </div>
        )}

        {/* View Mode: SHOWCASE MANAGER */}
        {viewMode === 'showcase' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontFamily: 'Outfit', fontSize: '1.4rem' }}>Itens da Vitrine Ativos ({showcaseItems.length})</h2>
              <button 
                className="btn-back" 
                style={{ background: '#ffb800', color: '#000', borderColor: '#ffb800', fontWeight: '800' }}
                onClick={() => {
                  setEditingShowcase(null);
                  setShowcaseForm({
                    id: 'showcase_' + Date.now(),
                    title: '',
                    category: 'Branding Cinematográfico',
                    media_type: 'video_mp4',
                    media_url: '',
                    poster_url: '',
                    caption: '',
                    views: '15K',
                    likes: '1.5K'
                  });
                  setShowModalShowcase(true);
                }}
              >
                <Plus size={16} />
                <span>Adicionar Nova Mídia</span>
              </button>
            </div>

            <div className="showcase-grid">
              {showcaseItems.map(item => (
                <div className="showcase-admin-card" key={item.id}>
                  <span className="showcase-type-badge">{item.media_type || item.type || 'Mídia BRA'}</span>
                  <h4 style={{ fontFamily: 'Outfit', fontSize: '1.1rem', marginBottom: '0.4rem' }}>{item.title || item.caption?.slice(0, 40) || 'Sem título'}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1rem' }}>{item.category || 'Solução Audiovisual'}</p>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', wordBreak: 'break-all', marginBottom: '1.2rem' }}>
                    URL: {item.media_url || item.url || 'Interna'}
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      className="btn-action-icon"
                      onClick={() => {
                        setEditingShowcase(item);
                        setShowcaseForm({
                          id: item.id,
                          title: item.title || '',
                          category: item.category || 'Branding Cinematográfico',
                          media_type: item.media_type || 'video_mp4',
                          media_url: item.media_url || '',
                          poster_url: item.poster_url || '',
                          caption: item.caption || '',
                          views: item.views || '10K',
                          likes: item.likes || '1K'
                        });
                        setShowModalShowcase(true);
                      }}
                    >
                      <Edit size={14} />
                    </button>
                    <button 
                      className="btn-action-icon" 
                      style={{ color: '#f87171' }}
                      onClick={() => handleDeleteShowcase(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View Mode: CRM & DATABASE */}
        {(viewMode === 'crm' || viewMode === 'database') && (
          <>
            {/* Metrics */}
            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-label">Total de Leads</span>
                <div className="metric-value">{leads.length}</div>
              </div>
              <div className="metric-card">
                <span className="metric-label">Qualificados</span>
                <div className="metric-value" style={{ color: '#34d399' }}>
                  {leads.filter(l => l.status === 'qualified' || l.status === 'proposal').length}
                </div>
              </div>
              <div className="metric-card">
                <span className="metric-label">Experiência Top</span>
                <div className="metric-value" style={{ fontSize: '1.4rem', paddingTop: '0.4rem' }}>BRA PREMIUM</div>
              </div>
              <div className="metric-card">
                <span className="metric-label">Faturamento Médio</span>
                <div className="metric-value" style={{ fontSize: '1.4rem', paddingTop: '0.4rem', color: '#60a5fa' }}>R$ 100k+</div>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="controls-bar">
              <div className="search-box">
                <Search size={16} className="search-icon" />
                <input 
                  type="text"
                  className="search-input"
                  placeholder="Buscar por nome, empresa ou instagram..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select 
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Todas as Fases</option>
                <option value="new">Novo Lead</option>
                <option value="contacted">Em Contato</option>
                <option value="qualified">Qualificado</option>
                <option value="proposal">Proposta Enviada</option>
                <option value="closed">Fechado</option>
                <option value="lost">Perdido</option>
              </select>
            </div>

            {/* Leads Table */}
            <div className="leads-table-wrapper">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Cliente / Empresa</th>
                    <th>Instagram</th>
                    <th>Faturamento</th>
                    <th>Experiência</th>
                    <th>Status no Funil</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map(lead => (
                    <tr key={lead.id}>
                      <td>
                        <div style={{ fontWeight: '700', color: '#fff' }}>{lead.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>{lead.company || 'Pessoa Física'}</div>
                      </td>
                      <td style={{ color: '#ffb800' }}>{lead.instagram || 'N/A'}</td>
                      <td>{lead.revenue || 'Não informado'}</td>
                      <td>
                        <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#34d399' }}>
                          {lead.experience || 'BRA ONE'}
                        </span>
                      </td>
                      <td>
                        <select
                          className="filter-select"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                          value={lead.status || 'new'}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        >
                          <option value="new">Novo Lead</option>
                          <option value="contacted">Em Contato</option>
                          <option value="qualified">Qualificado</option>
                          <option value="proposal">Proposta Enviada</option>
                          <option value="closed">Fechado</option>
                          <option value="lost">Perdido</option>
                        </select>
                      </td>
                      <td>
                        <button className="btn-action-icon" onClick={() => setSelectedLead(lead)} title="Ver Ficha">
                          <Eye size={16} />
                        </button>
                        <button 
                          className="btn-action-icon btn-action-wa"
                          onClick={() => {
                            const text = `Olá ${lead.name}, sou da BRA Produções. Recebemos sua qualificação para a ${lead.company || lead.name} referente à experiência ${lead.experience || 'BRA'}.`;
                            window.open(`https://wa.me/55${(lead.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
                          }}
                          title="Abrir WhatsApp"
                        >
                          <MessageSquare size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Lead Detail Modal */}
        {selectedLead && (
          <div className="modal-overlay" onClick={() => setSelectedLead(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedLead(null)}>
                <X size={20} />
              </button>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.6rem', marginBottom: '1.5rem', color: '#ffb800' }}>
                Ficha do Cliente: {selectedLead.name}
              </h3>
              <div className="detail-row"><span className="detail-label">Empresa:</span><span className="detail-value">{selectedLead.company || 'Pessoa Física'}</span></div>
              <div className="detail-row"><span className="detail-label">Segmento:</span><span className="detail-value">{selectedLead.segment || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">Instagram:</span><span className="detail-value">{selectedLead.instagram || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">WhatsApp:</span><span className="detail-value">{selectedLead.whatsapp}</span></div>
              <div className="detail-row"><span className="detail-label">Faturamento Mensal:</span><span className="detail-value">{selectedLead.revenue || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">Experiência Selecionada:</span><span className="detail-value" style={{ color: '#ffb800', fontWeight: '700' }}>{selectedLead.experience || 'BRA ONE'}</span></div>
              <div className="detail-row"><span className="detail-label">Maior Desafio:</span><span className="detail-value">{selectedLead.challenge || 'N/A'}</span></div>
              <div className="detail-row"><span className="detail-label">Resultado Desejado:</span><span className="detail-value">{selectedLead.result || 'N/A'}</span></div>
            </div>
          </div>
        )}

        {/* Showcase Item Form Modal */}
        {showModalShowcase && (
          <div className="modal-overlay" onClick={() => setShowModalShowcase(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowModalShowcase(false)}>
                <X size={20} />
              </button>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1.5rem', color: '#ffb800' }}>
                {editingShowcase ? 'Editar Mídia da Vitrine' : 'Nova Mídia na Vitrine Premium'}
              </h3>
              <form onSubmit={handleSaveShowcase}>
                <label className="detail-label">Título do Item</label>
                <input 
                  type="text" 
                  className="form-input-admin" 
                  required 
                  placeholder="Ex: Posicionamento Cinematográfico de Luxo" 
                  value={showcaseForm.title}
                  onChange={(e) => setShowcaseForm(p => ({ ...p, title: e.target.value }))}
                />

                <label className="detail-label">Categoria / Nível</label>
                <input 
                  type="text" 
                  className="form-input-admin" 
                  placeholder="Ex: Branding Cinematográfico" 
                  value={showcaseForm.category}
                  onChange={(e) => setShowcaseForm(p => ({ ...p, category: e.target.value }))}
                />

                <label className="detail-label">Tipo de Mídia</label>
                <select 
                  className="form-input-admin"
                  value={showcaseForm.media_type}
                  onChange={(e) => setShowcaseForm(p => ({ ...p, media_type: e.target.value }))}
                >
                  <option value="video_mp4">Vídeo MP4 Direto</option>
                  <option value="youtube">YouTube Embed (URL / ID)</option>
                  <option value="vimeo">Vimeo Embed (URL / ID)</option>
                  <option value="image">Imagem HD (URL)</option>
                  <option value="gif">GIF Animado (URL)</option>
                  <option value="gradient_dark">Gradiente Cinematográfico Escuro</option>
                  <option value="gradient_emerald">Gradiente Esmeralda BRA</option>
                  <option value="gradient_purple">Gradiente Roxo Sofisticado</option>
                  <option value="gradient_pink">Gradiente Rosa Inovação</option>
                </select>

                <label className="detail-label">URL da Mídia (ou Gradiente)</label>
                <input 
                  type="text" 
                  className="form-input-admin" 
                  required 
                  placeholder="https://... ou gradient-1" 
                  value={showcaseForm.media_url}
                  onChange={(e) => setShowcaseForm(p => ({ ...p, media_url: e.target.value }))}
                />

                <label className="detail-label">Descrição / Legenda</label>
                <textarea 
                  className="form-input-admin" 
                  rows={3}
                  placeholder="Descrição da produção e posicionamento..." 
                  value={showcaseForm.caption}
                  onChange={(e) => setShowcaseForm(p => ({ ...p, caption: e.target.value }))}
                />

                <button 
                  type="submit" 
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #ffb800 0%, #d97706 100%)',
                    color: '#000',
                    fontWeight: '800',
                    border: 'none',
                    padding: '1rem',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    marginTop: '1rem'
                  }}
                >
                  Salvar na Vitrine Premium
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
