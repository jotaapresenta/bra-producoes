import React, { useState, useEffect, useRef } from 'react';
import { api } from '../utils/api';
import { 
  Play, 
  Check, 
  ArrowRight, 
  Sparkles, 
  Video, 
  Camera, 
  Compass, 
  Cpu, 
  Send,
  Instagram, 
  Layers, 
  Shield, 
  Workflow, 
  Heart,
  Eye
} from 'lucide-react';

export default function LandingPage() {
  // Intro cinematic states
  const [introFinished, setIntroFinished] = useState(
    () => sessionStorage.getItem('bra-intro-finished') === 'true'
  );
  const [introStep, setIntroStep] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    segment: '',
    instagram: '',
    whatsapp: '',
    revenue: '',
    objective: '',
    budget: '',
    challenge: '',
    result: '',
    experience: 'BRA ONE'
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Active portfolio and scroll animations
  const [activeWordIndex, setActiveWordIndex] = useState(-1);
  const [showcaseItems, setShowcaseItems] = useState([]);
  const scrollSectionRef = useRef(null);
  const formSectionRef = useRef(null);
  const experiencesSectionRef = useRef(null);

  // Fetch Showcase Vitrine Premium
  useEffect(() => {
    const fetchShowcase = async () => {
      try {
        const data = await api.getShowcaseFeed();
        setShowcaseItems(data || []);
      } catch (err) {
        console.error('Failed to load Showcase feed:', err);
      }
    };
    fetchShowcase();
  }, []);

  // Cinematic Intro Sequence Control
  useEffect(() => {
    if (introFinished) return;

    const phrasesCount = 5;
    const intervalTime = 3000; // 3 seconds per phrase

    const interval = setInterval(() => {
      setIntroStep(prev => {
        if (prev >= phrasesCount - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIntroFinished(true);
            sessionStorage.setItem('bra-intro-finished', 'true');
          }, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [introFinished]);

  // Scroll Event Listener for Word reveal
  useEffect(() => {
    if (!introFinished) return;

    const handleScroll = () => {
      if (!scrollSectionRef.current) return;
      const rect = scrollSectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const sectionHeight = rect.height;
      const relativeY = windowHeight - rect.top;
      const progress = Math.min(Math.max(relativeY / (sectionHeight + windowHeight), 0), 1);

      const start = 0.1;
      const end = 0.85;
      if (progress < start) {
        setActiveWordIndex(-1);
      } else if (progress > end) {
        setActiveWordIndex(6);
      } else {
        const index = Math.floor(((progress - start) / (end - start)) * 7);
        setActiveWordIndex(index);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [introFinished]);

  // Handle Form Submission
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) {
      alert('Nome e WhatsApp são obrigatórios.');
      return;
    }

    setFormSubmitting(true);
    try {
      await api.createLead(formData);
      setFormSuccess(true);
      
      localStorage.setItem('bra-lead-submitted', 'true');

      if (window.gtag) {
        window.gtag('event', 'lead_captured', {
          experience: formData.experience,
          company: formData.company
        });
      }
      
      setTimeout(() => {
        const text = `Olá BRA, acabei de solicitar meu Diagnóstico Gratuito para a empresa ${formData.company || formData.name}. Gostaria de agendar o contato.`;
        const whatsappUrl = `https://wa.me/5527992770009?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
      }, 1500);

    } catch (err) {
      console.error(err);
      alert('Erro ao enviar o formulário. Por favor, tente novamente.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Cinematic Intro Render
  if (!introFinished) {
    const introPhrases = [
      "BRA",
      "EXISTEM MARCAS QUE SÃO ESQUECIDAS.",
      "EXISTEM MARCAS QUE SÃO LEMBRADAS.",
      "QUAL DELAS SERÁ A SUA?",
      "COMUNICAÇÃO INTELIGENTE PARA MARCAS QUE QUEREM SER LEMBRADAS."
    ];

    return (
      <div className="cinematic-intro-bg">
        <div className="cinematic-text-wrapper">
          {introPhrases.map((phrase, idx) => (
            <h1
              key={idx}
              className={`cinematic-phrase ${introStep === idx ? 'fade-in' : 'fade-out'}`}
              style={{
                letterSpacing: idx === 0 ? '0.25em' : '0.05em',
                fontSize: idx === 0 ? '4rem' : idx === 4 ? '1.8rem' : '2.2rem',
                fontWeight: idx === 0 ? '900' : '300',
                color: idx === 0 ? '#ffb800' : '#ffffff'
              }}
            >
              {phrase}
            </h1>
          ))}
        </div>
        <button className="skip-intro-btn" onClick={() => {
          setIntroFinished(true);
          sessionStorage.setItem('bra-intro-finished', 'true');
        }}>
          Pular Introdução →
        </button>
      </div>
    );
  }

  return (
    <div className="bra-landing-root">
      <style>{`
        /* Colors & Theme */
        .bra-landing-root {
          background-color: #000000;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* Top Header */
        .premium-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4rem;
          z-index: 100;
        }
        .header-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 900;
          font-size: 1.8rem;
          letter-spacing: 0.15em;
          color: #ffffff;
          background: linear-gradient(135deg, #ffffff 0%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          cursor: pointer;
        }
        .header-nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-link-item {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
          transition: color 0.3s;
          background: none;
          border: none;
          cursor: pointer;
        }
        .nav-link-item:hover {
          color: #ffb800;
        }
        .header-cta {
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          border: none;
          padding: 0.6rem 1.2rem;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .header-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
        }

        /* Hero Section */
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 8rem 2rem 4rem;
          text-align: center;
          position: relative;
          background: radial-gradient(circle at center, rgba(16, 185, 129, 0.04) 0%, rgba(245, 158, 11, 0.04) 50%, rgba(0,0,0,0) 100%);
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
        }
        .hero-title {
          font-family: 'Outfit', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          max-width: 900px;
          margin-bottom: 1.5rem;
        }
        .hero-title span {
          background: linear-gradient(135deg, #ffffff 40%, #ffb800 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 1.2rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.65);
          max-width: 750px;
          margin-bottom: 3rem;
          font-weight: 300;
        }
        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .btn-premium {
          background: linear-gradient(135deg, #ffb800 0%, #eab308 100%);
          color: #000000;
          border: none;
          padding: 1.1rem 2.5rem;
          border-radius: 12px;
          font-weight: 800;
          font-size: 1rem;
          letter-spacing: 0.03em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .btn-premium:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
        }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 1.1rem 2.5rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: background 0.3s, border-color 0.3s;
        }
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.07);
          border-color: rgba(255, 255, 255, 0.2);
        }

        /* Scroll Animations Section */
        .scroll-reveal-section {
          background: #000000;
          padding: 12rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          position: relative;
        }
        .scroll-word-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          max-width: 900px;
        }
        .scroll-word {
          font-family: 'Outfit', sans-serif;
          font-size: 3.5rem;
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: color 0.4s ease, opacity 0.4s ease, transform 0.4s ease;
          opacity: 0.15;
          color: #ffffff;
          transform: scale(0.95);
        }
        .scroll-word.active {
          opacity: 1;
          color: #ffb800;
          transform: scale(1.05);
          text-shadow: 0 0 30px rgba(245, 158, 11, 0.3);
        }
        .scroll-question {
          margin-top: 4rem;
          font-size: 2.2rem;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
          transition: opacity 0.6s ease, transform 0.6s ease;
          opacity: 0.1;
          color: #34d399;
        }
        .scroll-question.active {
          opacity: 1;
          transform: translateY(0);
          text-shadow: 0 0 20px rgba(52, 211, 153, 0.2);
        }

        /* Value Cards Section */
        .value-section {
          padding: 8rem 4rem;
          background: #030306;
          position: relative;
        }
        .section-header {
          text-align: center;
          margin-bottom: 5rem;
        }
        .section-tag {
          font-size: 0.8rem;
          color: #ffb800;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 700;
          margin-bottom: 1rem;
          display: block;
        }
        .section-title {
          font-family: 'Outfit', sans-serif;
          font-size: 2.8rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          max-width: 700px;
          margin: 0 auto;
        }
        .value-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .premium-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(20px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s, box-shadow 0.4s;
          position: relative;
          overflow: hidden;
        }
        .premium-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.3), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .premium-card:hover {
          transform: translateY(-8px);
          border-color: rgba(245, 158, 11, 0.25);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        }
        .premium-card:hover::before {
          opacity: 1;
        }
        .card-icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffb800;
          margin-bottom: 2rem;
          transition: transform 0.3s;
        }
        .premium-card:hover .card-icon-wrapper {
          transform: scale(1.1);
          background: rgba(245, 158, 11, 0.1);
        }
        .card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .card-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.95rem;
          line-height: 1.6;
          font-weight: 300;
        }

        /* Portfolio Results Section */
        .portfolio-section {
          padding: 8rem 4rem;
          background: #000000;
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .portfolio-item {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          background: rgba(10, 10, 15, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.05);
          aspect-ratio: 16/10;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.5rem;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s;
        }
        .portfolio-item:hover {
          transform: scale(1.02);
          border-color: rgba(245, 158, 11, 0.3);
        }
        .portfolio-bg-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 80%);
          z-index: 1;
        }
        .portfolio-visual-mock {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 80% 20%, rgba(245,158,11,0.15) 0%, transparent 50%),
                      radial-gradient(circle at 20% 80%, rgba(16,185,129,0.1) 0%, transparent 60%);
          opacity: 0.6;
          transition: opacity 0.5s;
        }
        .portfolio-item:hover .portfolio-visual-mock {
          opacity: 0.9;
        }
        .portfolio-tagline {
          font-family: 'Outfit', sans-serif;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.4;
          z-index: 2;
          color: #ffffff;
          margin-bottom: 1.5rem;
        }
        .portfolio-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 2;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 1rem;
        }
        .portfolio-meta {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.5);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .portfolio-action {
          color: #ffb800;
          font-size: 0.85rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* Experiences Section */
        .experiences-section {
          padding: 8rem 4rem;
          background: #030306;
        }
        .experience-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .experience-card {
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 24px;
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: border-color 0.3s, transform 0.3s;
        }
        .experience-card:hover {
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-5px);
        }
        .exp-badge {
          position: absolute;
          top: -12px;
          right: 24px;
          background: #ffb800;
          color: #000;
          padding: 0.25rem 0.75rem;
          font-size: 0.7rem;
          font-weight: 900;
          border-radius: 999px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .exp-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.01em;
        }
        .exp-target {
          font-size: 0.9rem;
          color: #ffb800;
          font-weight: 500;
          margin-bottom: 2rem;
          min-height: 40px;
        }
        .exp-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 1.5rem;
        }
        .exp-feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.75);
        }
        .exp-check {
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .exp-btn {
          margin-top: auto;
          width: 100%;
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background 0.3s, border-color 0.3s, color 0.3s;
        }
        .experience-card:hover .exp-btn {
          background: #ffffff;
          color: #000000;
          border-color: #ffffff;
        }

        /* Instagram Feed Section */
        .instagram-section {
          padding: 8rem 4rem;
          background: #000000;
        }
        .insta-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          max-width: 1200px;
          margin: 3rem auto 0;
        }
        .insta-card {
          background: #050508;
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 20px;
          overflow: hidden;
          aspect-ratio: 9/16;
          position: relative;
          cursor: pointer;
        }
        .insta-visual {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(245,158,11,0.1) 0%, rgba(236,72,153,0.1) 100%);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          transition: background 0.3s;
        }
        .insta-card:hover .insta-visual {
          background: linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(236,72,153,0.2) 100%);
        }
        .insta-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 2;
        }
        .insta-logo-small {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .insta-reels-tag {
          font-size: 0.65rem;
          font-weight: 700;
          background: rgba(0, 0, 0, 0.6);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.1);
          letter-spacing: 0.05em;
        }
        .insta-overlay-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.9);
          opacity: 0;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.3s, transform 0.3s;
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          z-index: 3;
        }
        .insta-card:hover .insta-overlay-center {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        .insta-footer {
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .insta-caption {
          font-size: 0.8rem;
          line-height: 1.4;
          color: rgba(255,255,255,0.9);
          font-weight: 400;
          text-shadow: 0 2px 4px rgba(0,0,0,0.8);
        }
        .insta-metrics {
          display: flex;
          gap: 12px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
        }
        .insta-metric-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Intelligent Form Section */
        .form-section {
          padding: 8rem 4rem;
          background: #030306;
          position: relative;
        }
        .form-card {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 32px;
          padding: 4rem;
          backdrop-filter: blur(30px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8);
        }
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .form-group-full {
          grid-column: span 2;
        }
        .form-label {
          display: block;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }
        .form-input, .form-select, .form-textarea {
          width: 100%;
          padding: 1rem 1.2rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.3s, background-color 0.3s;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: #ffb800;
          background-color: rgba(0, 0, 0, 0.5);
        }
        .form-select {
          cursor: pointer;
        }
        .form-select option {
          background-color: #0c0c12;
          color: #fff;
        }
        .form-textarea {
          min-height: 100px;
          resize: vertical;
        }
        .form-btn-wrapper {
          margin-top: 3rem;
          display: flex;
          justify-content: center;
        }
        .form-submit-btn {
          width: 100%;
          max-width: 400px;
          padding: 1.2rem 2.5rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #ffb800 0%, #d97706 100%);
          color: #000000;
          font-size: 1.1rem;
          font-weight: 800;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .form-submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.4);
        }
        .form-success-wrapper {
          text-align: center;
          padding: 3rem 1rem;
        }
        .success-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(52, 211, 153, 0.1);
          border: 1px solid rgba(52, 211, 153, 0.3);
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
        }

        /* Integration Badges Display */
        .integrations-bar {
          margin-top: 4rem;
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,0.04);
          padding-top: 2rem;
        }
        .integration-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 0.4rem 1rem;
          border-radius: 6px;
        }
        .integration-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34d399;
        }

        /* Cinematic Closing Section */
        .closing-section {
          background: #000000;
          padding: 10rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 90vh;
          position: relative;
        }
        .closing-text-box {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-width: 900px;
          margin-bottom: 5rem;
        }
        .closing-phrase {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 300;
          line-height: 1.4;
          opacity: 0.85;
        }
        .closing-phrase-highlight {
          font-size: 2.5rem;
          font-weight: 800;
          color: #ffb800;
          margin-top: 1rem;
        }

        /* Footer Section */
        .premium-footer {
          background: #000000;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding: 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .footer-left {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-tagline {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.4);
          font-weight: 300;
        }
        .footer-right {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .admin-link {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.25);
          text-decoration: none;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.06);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          cursor: pointer;
          transition: color 0.3s, border-color 0.3s;
        }
        .admin-link:hover {
          color: #ffb800;
          border-color: rgba(245, 158, 11, 0.3);
        }

        /* Cinematic Intro Screen Specific */
        .cinematic-intro-bg {
          position: fixed;
          inset: 0;
          background-color: #000000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 2rem;
        }
        .cinematic-text-wrapper {
          position: relative;
          width: 100%;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cinematic-phrase {
          position: absolute;
          font-family: 'Outfit', sans-serif;
          text-align: center;
          width: 100%;
          max-width: 900px;
          line-height: 1.3;
          opacity: 0;
          transform: translateY(10px);
          transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .cinematic-phrase.fade-in {
          opacity: 1;
          transform: translateY(0);
        }
        .cinematic-phrase.fade-out {
          opacity: 0;
          transform: translateY(-10px);
        }
        .skip-intro-btn {
          position: absolute;
          bottom: 4rem;
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.4);
          font-size: 0.85rem;
          cursor: pointer;
          letter-spacing: 0.05em;
          transition: color 0.3s;
        }
        .skip-intro-btn:hover {
          color: #ffb800;
        }

        /* Responsive adaptations */
        @media (max-width: 768px) {
          .premium-header {
            padding: 0 1.5rem;
          }
          .header-nav {
            display: none;
          }
          .hero-title {
            font-size: 2.6rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
          .scroll-word {
            font-size: 2rem;
          }
          .scroll-question {
            font-size: 1.4rem;
          }
          .value-section {
            padding: 6rem 1.5rem;
          }
          .section-title {
            font-size: 2rem;
          }
          .portfolio-section {
            padding: 6rem 1.5rem;
          }
          .experiences-section {
            padding: 6rem 1.5rem;
          }
          .instagram-section {
            padding: 6rem 1.5rem;
          }
          .form-section {
            padding: 6rem 1.5rem;
          }
          .form-card {
            padding: 2rem 1.5rem;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .form-group-full {
            grid-column: span 1;
          }
          .closing-phrase {
            font-size: 1.3rem;
          }
          .closing-phrase-highlight {
            font-size: 1.6rem;
          }
          .premium-footer {
            padding: 3rem 1.5rem;
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>

      {/* Header bar */}
      <header className="premium-header">
        <div className="header-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          BRA
        </div>
        <nav className="header-nav">
          <button className="nav-link-item" onClick={() => scrollToSection(experiencesSectionRef)}>
            Experiências
          </button>
          <button className="nav-link-item" onClick={() => scrollToSection(formSectionRef)}>
            Qualificação
          </button>
        </nav>
        <button className="header-cta" onClick={() => scrollToSection(formSectionRef)}>
          Diagnóstico Gratuito
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={14} style={{ color: '#ffb800' }} />
          <span>Comunicação Inteligente para Grandes Marcas</span>
        </div>
        <h1 className="hero-title">
          SUA MARCA NÃO PRECISA APENAS SER VISTA.<br />
          <span>ELA PRECISA SER LEMBRADA.</span>
        </h1>
        <p className="hero-subtitle">
          Existe uma enorme diferença entre ser visto e ser desejado. Nós construímos marcas, experiências e histórias capazes de aumentar a percepção de valor do seu negócio através da comunicação inteligente.
        </p>
        <div className="hero-buttons">
          <button className="btn-premium" onClick={() => scrollToSection(formSectionRef)}>
            SOLICITAR DIAGNÓSTICO GRATUITO
            <ArrowRight size={18} />
          </button>
          <button className="btn-secondary" onClick={() => scrollToSection(experiencesSectionRef)}>
            CONHECER NOSSA EXPERIÊNCIA
          </button>
        </div>
      </section>

      {/* Second Section: Scroll Reveal Words */}
      <section className="scroll-reveal-section" ref={scrollSectionRef}>
        <div className="scroll-word-grid">
          <span className={`scroll-word ${activeWordIndex >= 0 ? 'active' : ''}`}>CONFIANÇA</span>
          <span className={`scroll-word ${activeWordIndex >= 1 ? 'active' : ''}`}>AUTORIDADE</span>
          <span className={`scroll-word ${activeWordIndex >= 2 ? 'active' : ''}`}>SOFISTICAÇÃO</span>
          <span className={`scroll-word ${activeWordIndex >= 3 ? 'active' : ''}`}>CONEXÃO</span>
          <span className={`scroll-word ${activeWordIndex >= 4 ? 'active' : ''}`}>DESEJO</span>
          <span className={`scroll-word ${activeWordIndex >= 5 ? 'active' : ''}`}>LEMBRANÇA</span>
          
          <h3 className={`scroll-question ${activeWordIndex >= 6 ? 'active' : ''}`}>
            SUA MARCA COMUNICA TUDO ISSO?
          </h3>
        </div>
      </section>

      {/* Third Section: Value Creation Cards */}
      <section className="value-section">
        <div className="section-header">
          <span className="section-tag">Posicionamento estratégico</span>
          <h2 className="section-title">
            NÃO CRIAMOS CONTEÚDOS. CRIAMOS PERCEPÇÃO DE VALOR.
          </h2>
        </div>

        <div className="value-grid">
          {/* Card 1: Estratégia */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Compass size={24} />
            </div>
            <h3 className="card-title">Estratégia</h3>
            <p className="card-desc">
              Delineamos o posicionamento ideal e as narrativas fundamentais para elevar a marca perante o mercado e se diferenciar.
            </p>
          </div>

          {/* Card 2: Comunicação */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Layers size={24} />
            </div>
            <h3 className="card-title">Comunicação Inteligente</h3>
            <p className="card-desc">
              Diálogos estrategicamente desenhados que ressoam clareza, sofisticação e os valores centrais do negócio.
            </p>
          </div>

          {/* Card 3: Audiovisual */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Video size={24} />
            </div>
            <h3 className="card-title">Produção Audiovisual</h3>
            <p className="card-desc">
              Produções cinematográficas premium que envolvem e geram desejo, convertendo a atenção do espectador em conexão duradoura.
            </p>
          </div>

          {/* Card 4: Inteligência Artificial */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Cpu size={24} />
            </div>
            <h3 className="card-title">Inteligência Artificial</h3>
            <p className="card-desc">
              Implementação de fluxos autônomos de captação e análise de mercado para acelerar a entrega estratégica.
            </p>
          </div>

          {/* Card 5: Fotografia */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Camera size={24} />
            </div>
            <h3 className="card-title">Fotografia Premium</h3>
            <p className="card-desc">
              Retratos corporativos e ensaios artísticos executados para construir e demonstrar inquestionável autoridade visual.
            </p>
          </div>

          {/* Card 6: Direção Criativa */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Sparkles size={24} />
            </div>
            <h3 className="card-title">Direção Criativa</h3>
            <p className="card-desc">
              Cuidado milimétrico em cada detalhe de design, iluminação e enquadramento para garantir a elegância corporativa.
            </p>
          </div>

          {/* Card 7: Experiências */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Workflow size={24} />
            </div>
            <h3 className="card-title">Experiências Exclusivas</h3>
            <p className="card-desc">
              Design de pontos de contato singulares que geram uma sensação de privilégio e sofisticação desde o primeiro contato.
            </p>
          </div>

          {/* Card 8: Posicionamento */}
          <div className="premium-card">
            <div className="card-icon-wrapper">
              <Shield size={24} />
            </div>
            <h3 className="card-title">Conselho de Marca</h3>
            <p className="card-desc">
              Estruturação e blindagem da imagem da empresa, elevando o valor percebido intangível de suas marcas.
            </p>
          </div>
        </div>
      </section>

      {/* Fourth Section: Portfolio Results */}
      <section className="portfolio-section">
        <div className="section-header">
          <span className="section-tag">Apresentação e Desempenho</span>
          <h2 className="section-title">RESULTADOS.</h2>
        </div>

        <div className="portfolio-grid">
          {/* Portfolio Case 1 */}
          <a href="https://www.instagram.com/braproducoes/" target="_blank" rel="noopener noreferrer" className="portfolio-item" style={{ textDecoration: 'none' }}>
            <div className="portfolio-visual-mock" />
            <div className="portfolio-bg-gradient" />
            <h3 className="portfolio-tagline">
              UMA MARCA NÃO CRESCE APENAS PORQUE É BOA. ELA CRESCE PORQUE AS PESSOAS SE LEMBRAM DELA.
            </h3>
            <div className="portfolio-footer">
              <div className="portfolio-meta">
                <Play size={12} />
                <span>Posicionamento de Autoridade</span>
              </div>
              <div className="portfolio-action">
                <span>Ver Case</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </a>

          {/* Portfolio Case 2 */}
          <a href="https://www.instagram.com/braproducoes/" target="_blank" rel="noopener noreferrer" className="portfolio-item" style={{ textDecoration: 'none' }}>
            <div className="portfolio-visual-mock" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.15) 0%, transparent 70%)' }} />
            <div className="portfolio-bg-gradient" />
            <h3 className="portfolio-tagline">
              UMA EXPERIÊNCIA COMEÇA MUITO ANTES DO PRIMEIRO CONTATO. ELA COMEÇA NA FORMA COMO SUA MARCA É PERCEBIDA.
            </h3>
            <div className="portfolio-footer">
              <div className="portfolio-meta">
                <Play size={12} />
                <span>Branding Cinematográfico</span>
              </div>
              <div className="portfolio-action">
                <span>Ver Case</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </a>

          {/* Portfolio Case 3 */}
          <a href="https://www.instagram.com/braproducoes/" target="_blank" rel="noopener noreferrer" className="portfolio-item" style={{ textDecoration: 'none' }}>
            <div className="portfolio-visual-mock" style={{ background: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.18) 0%, transparent 60%)' }} />
            <div className="portfolio-bg-gradient" />
            <h3 className="portfolio-tagline">
              AS MELHORES HISTÓRIAS MERECEM SER CONTADAS.
            </h3>
            <div className="portfolio-footer">
              <div className="portfolio-meta">
                <Play size={12} />
                <span>Narrativas Corporativas</span>
              </div>
              <div className="portfolio-action">
                <span>Ver Case</span>
                <ArrowRight size={14} />
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Fifth Section: Experiences BRA */}
      <section className="experiences-section" ref={experiencesSectionRef}>
        <div className="section-header">
          <span className="section-tag">Portfólio de Soluções</span>
          <h2 className="section-title">EXPERIÊNCIAS BRA</h2>
        </div>

        <div className="experience-grid">
          {/* Card 1: BRA ONE */}
          <div className="experience-card">
            <h3 className="exp-title">BRA ONE</h3>
            <p className="exp-target">Para empresas iniciando seu posicionamento estratégico.</p>
            <div className="exp-features">
              {['Estratégia', 'Produção Premium', 'Direção Criativa', 'Comunicação Inteligente', 'Experiência Personalizada'].map((feat, i) => (
                <div className="exp-feature-item" key={i}>
                  <span className="exp-check"><Check size={14} /></span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <button className="exp-btn" onClick={() => {
              setFormData(prev => ({ ...prev, experience: 'BRA ONE' }));
              scrollToSection(formSectionRef);
            }}>Selecionar Experiência</button>
          </div>

          {/* Card 2: BRA AUTHORITY */}
          <div className="experience-card">
            <h3 className="exp-title">BRA AUTHORITY</h3>
            <p className="exp-target">Para empresas em crescimento que buscam consolidação.</p>
            <div className="exp-features">
              {['Estratégia', 'Produção Premium', 'Direção Criativa', 'Comunicação Inteligente', 'Experiência Personalizada'].map((feat, i) => (
                <div className="exp-feature-item" key={i}>
                  <span className="exp-check"><Check size={14} /></span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <button className="exp-btn" onClick={() => {
              setFormData(prev => ({ ...prev, experience: 'BRA AUTHORITY' }));
              scrollToSection(formSectionRef);
            }}>Selecionar Experiência</button>
          </div>

          {/* Card 3: BRA PREMIUM */}
          <div className="experience-card" style={{ borderColor: 'rgba(245, 158, 11, 0.3)' }}>
            <span className="exp-badge">Desejado</span>
            <h3 className="exp-title">BRA PREMIUM</h3>
            <p className="exp-target">Para empresas de alto padrão que dominam seus nichos.</p>
            <div className="exp-features">
              {['Estratégia', 'Produção Premium', 'Direção Criativa', 'Comunicação Inteligente', 'Experiência Personalizada'].map((feat, i) => (
                <div className="exp-feature-item" key={i}>
                  <span className="exp-check"><Check size={14} /></span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <button className="exp-btn" style={{ background: '#ffb800', color: '#000000', borderColor: '#ffb800' }} onClick={() => {
              setFormData(prev => ({ ...prev, experience: 'BRA PREMIUM' }));
              scrollToSection(formSectionRef);
            }}>Selecionar Experiência</button>
          </div>

          {/* Card 4: BRA SIGNATURE */}
          <div className="experience-card">
            <h3 className="exp-title">BRA SIGNATURE</h3>
            <p className="exp-target">Para contratos mensais recorrentes de posicionamento contínuo.</p>
            <div className="exp-features">
              {['Estratégia', 'Produção Premium', 'Direção Criativa', 'Comunicação Inteligente', 'Experiência Personalizada'].map((feat, i) => (
                <div className="exp-feature-item" key={i}>
                  <span className="exp-check"><Check size={14} /></span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <button className="exp-btn" onClick={() => {
              setFormData(prev => ({ ...prev, experience: 'BRA SIGNATURE' }));
              scrollToSection(formSectionRef);
            }}>Selecionar Experiência</button>
          </div>
        </div>
      </section>

      {/* Sixth Section: Showcase Vitrine Premium BRA */}
      <section className="instagram-section">
        <div className="section-header">
          <span className="section-tag">VITRINE DE AUTORIDADE VISUAL</span>
          <h2 className="section-title">SHOWCASE PREMIUM BRA</h2>
        </div>

        <div className="insta-grid">
          {showcaseItems.map((item) => {
            let cardBgStyle = {};
            const mediaUrl = item.media_url || item.url || '';
            const mediaType = item.media_type || item.type || 'video_mp4';

            if (mediaUrl.startsWith('http')) {
              cardBgStyle = {
                backgroundImage: `url(${mediaUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              };
            } else if (mediaUrl === 'gradient-1' || mediaType === 'gradient_dark') {
              cardBgStyle = { background: 'linear-gradient(135deg, #09090e 0%, #1f1f2e 100%)' };
            } else if (mediaUrl === 'gradient-2' || mediaType === 'gradient_emerald') {
              cardBgStyle = { background: 'linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(245,158,11,0.12) 100%)' };
            } else if (mediaUrl === 'gradient-3' || mediaType === 'gradient_purple') {
              cardBgStyle = { background: 'linear-gradient(135deg, #050508 0%, #101018 100%)' };
            } else if (mediaUrl === 'gradient-4' || mediaType === 'gradient_pink') {
              cardBgStyle = { background: 'linear-gradient(135deg, rgba(236,72,153,0.12) 0%, rgba(139,92,246,0.12) 100%)' };
            } else {
              cardBgStyle = { background: 'linear-gradient(135deg, #050508 0%, #1a1a24 100%)' };
            }

            return (
              <div 
                key={item.id}
                className="insta-card"
                style={{ textDecoration: 'none', cursor: 'pointer' }}
                onClick={() => {
                  if (mediaUrl.startsWith('http')) {
                    window.open(mediaUrl, '_blank');
                  } else {
                    scrollToSection(formSectionRef);
                  }
                }}
              >
                <div className="insta-visual" style={cardBgStyle}>
                  {/* MP4 Direct Video Renderer */}
                  {mediaType === 'video_mp4' && mediaUrl.endsWith('.mp4') && (
                    <video 
                      src={mediaUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      loading="lazy" 
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  )}

                  <div className="insta-header" style={{ zIndex: 2 }}>
                    <div className="insta-logo-small">
                      <Sparkles size={14} />
                    </div>
                    <span className="insta-reels-tag">{item.category || item.type || 'BRA PRODUÇÕES'}</span>
                  </div>
                  <div className="insta-overlay-center" style={{ zIndex: 3 }}>
                    <Play size={20} />
                  </div>
                  <div className="insta-footer" style={{ zIndex: 2 }}>
                    <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.05rem', fontWeight: '800', color: '#ffffff', marginBottom: '0.3rem' }}>
                      {item.title || 'Produção Audiovisual BRA'}
                    </h4>
                    <p className="insta-caption" style={{ 
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' 
                    }}>
                      {item.caption || item.description}
                    </p>
                    <div className="insta-metrics">
                      <div className="insta-metric-item">
                        <Eye size={12} /> 
                        <span>{typeof item.views === 'number' ? `${(item.views/1000).toFixed(1)}K` : (item.views || '25.4K')}</span>
                      </div>
                      <div className="insta-metric-item">
                        <Heart size={12} /> 
                        <span>{typeof item.likes === 'number' ? `${(item.likes/1000).toFixed(1)}K` : (item.likes || '2.1K')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seventh Section: Intelligent qualification Form */}
      <section className="form-section" ref={formSectionRef}>
        <div className="section-header">
          <span className="section-tag">AQUISIÇÃO E AVALIAÇÃO</span>
          <h2 className="section-title">SOLICITE SEU DIAGNÓSTICO GRATUITO</h2>
        </div>

        <div className="form-card">
          {formSuccess ? (
            <div className="form-success-wrapper">
              <div className="success-circle">
                <Check size={40} />
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-title)' }}>
                Qualificação Registrada
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem' }}>
                Suas informações de marca foram encaminhadas para nossa mesa de estratégia. Redirecionando para nossa linha direta...
              </p>
              <button 
                className="btn-premium" 
                style={{ margin: '0 auto' }}
                onClick={() => {
                  const text = `Olá BRA, preenchi a ficha de qualificação no site. Aguardo o retorno do meu diagnóstico.`;
                  window.open(`https://wa.me/5527992770009?text=${encodeURIComponent(text)}`, '_blank');
                }}
              >
                Conversar no WhatsApp
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit}>
              <div className="form-grid">
                {/* Nome */}
                <div>
                  <label className="form-label">Nome Completo *</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                {/* Empresa */}
                <div>
                  <label className="form-label">Empresa</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Nome da empresa"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  />
                </div>

                {/* Segmento */}
                <div>
                  <label className="form-label">Segmento de Atuação</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Ex: Tecnologia, Imobiliário, Saúde"
                    value={formData.segment}
                    onChange={(e) => setFormData(prev => ({ ...prev, segment: e.target.value }))}
                  />
                </div>

                {/* Instagram */}
                <div>
                  <label className="form-label">Instagram da Marca</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="@suaempresa"
                    value={formData.instagram}
                    onChange={(e) => setFormData(prev => ({ ...prev, instagram: e.target.value }))}
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="form-label">WhatsApp Contato *</label>
                  <input
                    type="tel"
                    className="form-input"
                    required
                    placeholder="(00) 00000-0000"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  />
                </div>

                {/* Faturamento */}
                <div>
                  <label className="form-label">Faturamento Mensal Estimado</label>
                  <select
                    className="form-select"
                    value={formData.revenue}
                    onChange={(e) => setFormData(prev => ({ ...prev, revenue: e.target.value }))}
                  >
                    <option value="">Selecione a faixa</option>
                    <option value="Até R$ 10k">Até R$ 10k</option>
                    <option value="R$ 10k a R$ 50k">R$ 10k a R$ 50k</option>
                    <option value="R$ 50k a R$ 100k">R$ 50k a R$ 100k</option>
                    <option value="R$ 100k a R$ 500k">R$ 100k a R$ 500k</option>
                    <option value="Acima de R$ 500k">Acima de R$ 500k</option>
                  </select>
                </div>

                {/* Experiência Combinada */}
                <div className="form-group-full">
                  <label className="form-label">Qual Experiência BRA mais combina com seu momento?</label>
                  <select
                    className="form-select"
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                  >
                    <option value="BRA ONE">BRA ONE - Para novos posicionamentos</option>
                    <option value="BRA AUTHORITY">BRA AUTHORITY - Para crescimento expressivo</option>
                    <option value="BRA PREMIUM">BRA PREMIUM - Para posicionamento de alto luxo</option>
                    <option value="BRA SIGNATURE">BRA SIGNATURE - Contrato recorrente mensal</option>
                  </select>
                </div>

                {/* Maior desafio */}
                <div className="form-group-full">
                  <label className="form-label">Qual seu maior desafio de marca atualmente?</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Descreva suas maiores dores na atração ou posicionamento"
                    value={formData.challenge}
                    onChange={(e) => setFormData(prev => ({ ...prev, challenge: e.target.value }))}
                  />
                </div>

                {/* Resultado desejado */}
                <div className="form-group-full">
                  <label className="form-label">Qual resultado principal deseja alcançar?</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Qual faturamento ou posicionamento você busca?"
                    value={formData.result}
                    onChange={(e) => setFormData(prev => ({ ...prev, result: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-btn-wrapper">
                <button type="submit" className="form-submit-btn" disabled={formSubmitting}>
                  {formSubmitting ? 'Qualificando Dados...' : 'SOLICITAR AVALIAÇÃO DE IMAGEM'}
                  <Send size={18} />
                </button>
              </div>
            </form>
          )}

          {/* Automações Display bar */}
          <div className="integrations-bar">
            <div className="integration-badge">
              <span className="integration-dot" />
              <span>Pixel Meta Ativo</span>
            </div>
            <div className="integration-badge">
              <span className="integration-dot" />
              <span>Google Analytics</span>
            </div>
            <div className="integration-badge">
              <span className="integration-dot" style={{ background: '#3b82f6' }} />
              <span>Banco de Leads Seguro</span>
            </div>
            <div className="integration-badge">
              <span className="integration-dot" />
              <span>Follow-Up Instantâneo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Eighth Section: Cinematic Closing Sequence */}
      <section className="closing-section">
        <div className="closing-text-box">
          <p className="closing-phrase">EXISTEM EMPRESAS QUE SÃO ESCOLHIDAS PELO PREÇO.</p>
          <p className="closing-phrase">EXISTEM EMPRESAS QUE SÃO ESCOLHIDAS ANTES MESMO DO PRIMEIRO ORÇAMENTO.</p>
          <p className="closing-phrase closing-phrase-highlight">QUAL DELAS SERÁ A SUA?</p>
        </div>
        <button 
          className="btn-premium"
          style={{ padding: '1.25rem 3rem', fontSize: '1.1rem', letterSpacing: '0.05em' }}
          onClick={() => scrollToSection(formSectionRef)}
        >
          SOLICITAR DIAGNÓSTICO GRATUITO
        </button>
      </section>

      {/* Footer */}
      <footer className="premium-footer">
        <div className="footer-left">
          <span style={{ fontSize: '1.2rem', fontWeight: '900', fontFamily: 'var(--font-title)' }}>BRA</span>
          <p className="footer-tagline">
            COMUNICAÇÃO INTELIGENTE PARA MARCAS QUE QUEREM SER LEMBRADAS.
          </p>
        </div>
        <div className="footer-right">
          <a 
            href="https://wa.me/5527992770009" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="admin-link"
          >
            Contato Direto
          </a>
          <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)' }}>
            © {new Date().getFullYear()} BRA Inteligência. Todos os direitos reservados.
          </span>
        </div>
      </footer>
    </div>
  );
}
