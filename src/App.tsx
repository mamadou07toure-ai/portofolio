import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';

// Lazy loading pages for optimal code splitting & performance
const Home = lazy(() => import('@/pages/Home/Home'));
const Projects = lazy(() => import('@/pages/Projects/Projects'));
const Expertise = lazy(() => import('@/pages/Expertise/Expertise'));
const About = lazy(() => import('@/pages/About/About'));
const Journey = lazy(() => import('@/pages/Journey/Journey'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));

// Minimalist transition loader with M.TOURE signature
const PageLoader: React.FC = () => (
  <div
    style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      backgroundColor: '#101010',
      color: '#F5F5F5',
    }}
  >
    <div
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: '2px solid rgba(215, 25, 45, 0.2)',
        borderTopColor: '#D7192D',
        animation: 'spin 0.8s linear infinite',
      }}
    />
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.75rem',
        letterSpacing: '0.14em',
        color: '#888888',
      }}
    >
      M.TOURE // CHARGEMENT
    </span>
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <SEOHead />
      <PageLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projets" element={<Projects />} />
            <Route path="/expertise" element={<Expertise />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/parcours" element={<Journey />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </BrowserRouter>
  );
};

export default App;
