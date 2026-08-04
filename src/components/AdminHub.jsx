import React from 'react';
import { 
  Globe, 
  Users, 
  Database, 
  Send, 
  Instagram,
  Video, 
  Settings, 
  BookOpen, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function AdminHub({ onNavigate }) {
  return (
    <div className="admin-hub-root" style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: "'Inter', sans-serif",
      padding: '3rem 2rem'
    }}>
      <style>{`
        .admin-hub-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 2rem;
        }
        .admin-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 900;
          font-size: 2.2rem;
          letter-spacing: 0.15em;
          background: linear-gradient(135deg, #ffffff 0%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .admin-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 184, 0, 0.1);
          border: 1px solid rgba(255, 184, 0, 0.25);
          color: #ffb800;
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .admin-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }
        .admin-subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.05rem;
          margin-bottom: 3rem;
          max-width: 650px;
          font-weight: 300;
        }
        .hub-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }
        .hub-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s;
          position: relative;
          overflow: hidden;
        }
        .hub-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255, 184, 0, 0.35);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
          background: rgba(255, 255, 255, 0.035);
        }
        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(255, 184, 0, 0.1);
          border: 1px solid rgba(255, 184, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffb800;
          margin-bottom: 1.5rem;
          transition: transform 0.3s;
        }
        .hub-card:hover .card-icon {
          transform: scale(1.1);
        }
        .card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }
        .card-desc {
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.5;
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .card-action {
          font-size: 0.85rem;
          font-weight: 700;
          color: #ffb800;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .guide-banner {
          background: linear-gradient(135deg, rgba(255, 184, 0, 0.08) 0%, rgba(52, 211, 153, 0.08) 100%);
          border: 1px solid rgba(255, 184, 0, 0.2);
          border-radius: 24px;
          padding: 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .banner-text {
          max-width: 600px;
        }
        .banner-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }
        .banner-desc {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
        }
        .btn-guide {
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.95rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-guide:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(251, 191, 36, 0.35);
        }
      `}</style>

      <div className="admin-hub-container">
        {/* Top Header */}
        <header className="admin-header">
          <div>
            <div className="admin-logo">BRA PRODUÇÕES</div>
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
              MÁQUINA PREMIUM DE AQUISIÇÃO DE CLIENTES
            </span>
          </div>
          <div className="admin-badge">
            <ShieldCheck size={16} />
            <span>Central do Administrador</span>
          </div>
        </header>

        {/* Title */}
        <h1 className="admin-title">Painel de Controle Central</h1>
        <p className="admin-subtitle">
          Bem-vindo ao ponto único de gestão do BRA Produções. Acesse todas as funções administrativas de forma simples e intuitiva, sem necessidade de conhecimento técnico.
        </p>

        {/* Quick Action Grid */}
        <div className="hub-grid">
          {/* Card 1: Abrir Landing Page */}
          <div className="hub-card" onClick={() => onNavigate('landing')}>
            <div className="card-icon">
              <Globe size={24} />
            </div>
            <h3 className="card-title">Abrir Landing Page</h3>
            <p className="card-desc">
              Visualizar a versão pública oficial da Landing Page com experiência cinematográfica completa.
            </p>
            <div className="card-action">
              <span>Acessar Site Público</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 2: Abrir CRM */}
          <div className="hub-card" onClick={() => onNavigate('crm')}>
            <div className="card-icon">
              <Users size={24} />
            </div>
            <h3 className="card-title">Abrir CRM de Leads</h3>
            <p className="card-desc">
              Gerenciar a lista de clientes potenciais, qualificar contatos e avançar as etapas do funil de vendas.
            </p>
            <div className="card-action">
              <span>Gerenciar Clientes</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 3: Visualizar Leads */}
          <div className="hub-card" onClick={() => onNavigate('leads')}>
            <div className="card-icon">
              <Sparkles size={24} />
            </div>
            <h3 className="card-title">Visualizar Leads Capturados</h3>
            <p className="card-desc">
              Exibir a lista limpa e organizada dos leads recebidos pelo formulário de diagnóstico.
            </p>
            <div className="card-action">
              <span>Ver Lista de Leads</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 4: Visualizar Banco de Dados */}
          <div className="hub-card" onClick={() => onNavigate('database')}>
            <div className="card-icon">
              <Database size={24} />
            </div>
            <h3 className="card-title">Visualizar Banco de Dados</h3>
            <p className="card-desc">
              Interface simplificada para inspeção dos dados essenciais armazenados, sem jargões.
            </p>
            <div className="card-action">
              <span>Inspecionar Dados</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 5: Testar Formulário */}
          <div className="hub-card" onClick={() => onNavigate('test-form')}>
            <div className="card-icon">
              <Send size={24} />
            </div>
            <h3 className="card-title">Testar Formulário Inteligente</h3>
            <p className="card-desc">
              Navegar diretamente para a seção de teste do formulário qualificador de diagnóstico gratuito.
            </p>
            <div className="card-action">
              <span>Executar Teste</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 6: Vitrine Premium Showcase */}
          <div className="hub-card" onClick={() => onNavigate('showcase')}>
            <div className="card-icon">
              <Video size={24} />
            </div>
            <h3 className="card-title">Vitrine Premium (Showcase)</h3>
            <p className="card-desc">
              Gerenciar a vitrine audiovisual com vídeos MP4, YouTube, Vimeo e imagens HD de alta performance.
            </p>
            <div className="card-action">
              <span>Gerenciar Mídias</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* Card 7: Configurações */}
          <div className="hub-card" onClick={() => onNavigate('settings')}>
            <div className="card-icon">
              <Settings size={24} />
            </div>
            <h3 className="card-title">Configurações do Projeto</h3>
            <p className="card-desc">
              Acessar dados de contato (WhatsApp, redes) e parâmetros de integração ativas.
            </p>
            <div className="card-action">
              <span>Ver Configurações</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>

        {/* Visual Guide Banner */}
        <div className="guide-banner">
          <div className="banner-text">
            <h3 className="banner-title">Dúvidas sobre como operar o sistema?</h3>
            <p className="banner-desc">
              Acesse o Guia Visual Didático simplificado. Aprenda sem jargões como funciona o CRM, como os leads são armazenados e como publicar o site futuramente.
            </p>
          </div>
          <button className="btn-guide" onClick={() => onNavigate('guide')}>
            <BookOpen size={18} />
            <span>ABRIR GUIA DIDÁTICO</span>
          </button>
        </div>
      </div>
    </div>
  );
}
