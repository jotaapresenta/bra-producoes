import React from 'react';
import { 
  ArrowLeft, 
  Users, 
  Database, 
  Send, 
  MessageSquare, 
  UploadCloud, 
  CheckCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';

export default function AdminGuide({ onBack }) {
  return (
    <div className="guide-root" style={{
      minHeight: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      fontFamily: "'Inter', sans-serif",
      padding: '3rem 2rem'
    }}>
      <style>{`
        .guide-container {
          max-width: 900px;
          margin: 0 auto;
        }
        .top-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 3rem;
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
        }
        .btn-back:hover { background: rgba(255, 255, 255, 0.1); }
        .guide-header {
          margin-bottom: 3.5rem;
        }
        .guide-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.8rem;
          letter-spacing: -0.02em;
        }
        .guide-subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.6;
          font-weight: 300;
        }
        .section-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 2.5rem;
          margin-bottom: 2rem;
        }
        .section-card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #ffb800;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-card-text {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.7;
          font-weight: 300;
        }
        .step-list {
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .step-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1rem 1.2rem;
          border-radius: 12px;
        }
        .step-number {
          background: #ffb800;
          color: #000;
          font-weight: 800;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
        }
      `}</style>

      <div className="guide-container">
        <div className="top-nav">
          <button className="btn-back" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Voltar ao Painel Central</span>
          </button>
          <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            Guia Didático do Administrador
          </span>
        </div>

        <div className="guide-header">
          <h1 className="guide-title">📖 Guia Didático da Operação BRA</h1>
          <p className="guide-subtitle">
            Tudo o que você precisa saber sobre o funcionamento da Máquina de Aquisição, gestão de clientes e publicação, explicado em linguagem simples e sem jargões técnicos.
          </p>
        </div>

        {/* Section 1: O que é o CRM */}
        <div className="section-card">
          <h2 className="section-card-title">
            <Users size={22} />
            1. O que é o CRM e qual sua importância?
          </h2>
          <p className="section-card-text">
            O <strong>CRM (Customer Relationship Management)</strong> é a sua central de gestão de clientes. Para a BRA Produções, ele funciona como uma mesa de estratégia onde cada empresa que preenche a ficha de diagnóstico é organizada por nome, faturamento, desafio e estágio de negociação.
          </p>
        </div>

        {/* Section 2: O Banco de Dados */}
        <div className="section-card">
          <h2 className="section-card-title">
            <Database size={22} />
            2. O que é o Banco de Dados e como os dados são salvos?
          </h2>
          <p className="section-card-text">
            O <strong>Banco de Dados</strong> é o cofre digital da BRA. Toda vez que um potencial cliente preenche o formulário no site, suas informações de contato e orçamento são gravadas de forma permanente e estruturada no banco, garantindo que nenhum contato seja perdido.
          </p>
        </div>

        {/* Section 3: Onde chegam os leads */}
        <div className="section-card">
          <h2 className="section-card-title">
            <Send size={22} />
            3. Onde chegam os leads? (Fluxo de Entrada)
          </h2>
          <p className="section-card-text">
            Quando um visitante clica em solicitar diagnóstico e envia a ficha:
          </p>
          <div className="step-list">
            <div className="step-item">
              <div className="step-number">1</div>
              <div><strong>Gravado no Banco:</strong> O lead fica registrado no CRM para acompanhamento futuro.</div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div><strong>Notificação via WhatsApp:</strong> O cliente é direcionado ao WhatsApp da BRA (27 99277-0009) com o resumo da ficha preenchida.</div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div><strong>Eventos de Métricas:</strong> Os sistemas de análise (Google Analytics e Pixel da Meta) registram a conversão automaticamente.</div>
            </div>
          </div>
        </div>

        {/* Section 4: Como alterar status */}
        <div className="section-card">
          <h2 className="section-card-title">
            <MessageSquare size={22} />
            4. Como alterar o status dos clientes no funil de vendas?
          </h2>
          <p className="section-card-text">
            No painel do CRM, cada cliente possui um seletor de status. Basta selecionar a fase atual da negociação:
          </p>
          <div className="step-list">
            <div className="step-item"><span style={{ color: '#60a5fa', fontWeight: '700' }}>Novo Lead:</span> Ficha recebida, aguardando primeiro contato.</div>
            <div className="step-item"><span style={{ color: '#fbbf24', fontWeight: '700' }}>Em Contato:</span> Diálogo iniciado via WhatsApp.</div>
            <div className="step-item"><span style={{ color: '#34d399', fontWeight: '700' }}>Qualificado:</span> Empresa aprovada pela mesa estratégica.</div>
            <div className="step-item"><span style={{ color: '#c084fc', fontWeight: '700' }}>Proposta Enviada:</span> Experiência BRA apresentada.</div>
            <div className="step-item"><span style={{ color: '#4ade80', fontWeight: '700' }}>Fechado:</span> Contrato assinado!</div>
          </div>
        </div>

        {/* Section 5: Como testar */}
        <div className="section-card">
          <h2 className="section-card-title">
            <CheckCircle size={22} />
            5. Como realizar o teste do formulário?
          </h2>
          <p className="section-card-text">
            No Painel Central, clique no botão <strong>"Testar Formulário Inteligente"</strong>. Preencha dados fictícios de teste e envie. Em seguida, acesse o botão <strong>"Abrir CRM"</strong> para confirmar que seu teste apareceu no topo da lista.
          </p>
        </div>

        {/* Section 6: Deploy na Vercel */}
        <div className="section-card">
          <h2 className="section-card-title">
            <UploadCloud size={22} />
            6. Passo a Passo simplificado para publicar na internet (Vercel)
          </h2>
          <p className="section-card-text">
            Quando desejar colocar o site no ar oficialmente em <strong>braproducoes.com.br</strong>:
          </p>
          <div className="step-list">
            <div className="step-item">
              <div className="step-number">1</div>
              <div>Crie uma conta gratuita em <strong>vercel.com</strong>.</div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div>Conecte a pasta do projeto <code>bra-producoes</code> ao repositório GitHub ou envie os arquivos diretamente no painel da Vercel.</div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div>No painel da Vercel, acesse <em>Domains</em> e adicione o domínio <strong>braproducoes.com.br</strong>. O site estará 100% no ar com SSL gratuito e velocidade máxima.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
