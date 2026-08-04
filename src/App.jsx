import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AdminHub from './components/AdminHub';
import AdminCrm from './components/AdminCrm';
import AdminGuide from './components/AdminGuide';

export default function App() {
  const [route, setRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      return hash || 'landing';
    }
    return 'landing';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setRoute(hash);
      } else {
        setRoute('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newRoute) => {
    window.location.hash = newRoute;
    setRoute(newRoute);
  };

  const renderRoute = () => {
    switch (route) {
      case 'admin':
        return <AdminHub onNavigate={navigateTo} />;
      case 'crm':
        return <AdminCrm viewMode="crm" onBack={() => navigateTo('admin')} />;
      case 'leads':
        return <AdminCrm viewMode="crm" onBack={() => navigateTo('admin')} />;
      case 'database':
        return <AdminCrm viewMode="database" onBack={() => navigateTo('admin')} />;
      case 'showcase':
      case 'vitrine':
        return <AdminCrm viewMode="showcase" onBack={() => navigateTo('admin')} />;
      case 'settings':
        return <AdminCrm viewMode="settings" onBack={() => navigateTo('admin')} />;
      case 'guide':
        return <AdminGuide onBack={() => navigateTo('admin')} />;
      case 'test-form':
        return <LandingPage defaultScrollToForm={true} />;
      case 'instagram':
        return <LandingPage defaultScrollToInsta={true} />;
      case 'landing':
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="bra-app-root" style={{ minHeight: '100vh', background: '#000000' }}>
      {renderRoute()}
    </div>
  );
}
