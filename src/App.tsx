import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { PageLoader } from '@/components/ui/PageLoader/PageLoader';
import Home from '@/pages/Home/Home';

// Lazy loading secondary pages for optimal code splitting & performance
const Projects = lazy(() => import('@/pages/Projects/Projects'));
const Expertise = lazy(() => import('@/pages/Expertise/Expertise'));
const About = lazy(() => import('@/pages/About/About'));
const Journey = lazy(() => import('@/pages/Journey/Journey'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'));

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
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </BrowserRouter>
  );
};

export default App;
