import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoData, SITE_URL, SITE_NAME } from '@/data/seo';
import { personalInfo } from '@/data/personal';

export const SEOHead: React.FC = () => {
  const { pathname } = useLocation();

  const getPageKey = (path: string): string => {
    switch (path) {
      case '/':
        return 'home';
      case '/projets':
        return 'projects';
      case '/expertise':
        return 'expertise';
      case '/a-propos':
        return 'about';
      case '/parcours':
        return 'journey';
      case '/contact':
        return 'contact';
      default:
        return 'home';
    }
  };

  const currentSeo = seoData[getPageKey(pathname)] || seoData.home;

  useEffect(() => {
    // Update document title
    document.title = currentSeo.title;

    // Helper to set or create meta tag
    const setMeta = (nameAttr: string, nameVal: string, content: string) => {
      let meta = document.querySelector(`meta[${nameAttr}="${nameVal}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(nameAttr, nameVal);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    setMeta('name', 'description', currentSeo.description);
    setMeta('property', 'og:title', currentSeo.title);
    setMeta('property', 'og:description', currentSeo.description);
    setMeta('property', 'og:url', `${SITE_URL}${pathname}`);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', currentSeo.ogType || 'website');
    setMeta('property', 'og:image', `${SITE_URL}${currentSeo.ogImage || '/assets/branding/og-image.jpg'}`);
    setMeta('name', 'twitter:title', currentSeo.title);
    setMeta('name', 'twitter:description', currentSeo.description);

    // Structured Data JSON-LD (Schema.org Person & ProfilePage)
    const scriptId = 'json-ld-profile';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const jsonLdData = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: personalInfo.fullName,
      alternateName: personalInfo.signature,
      jobTitle: 'Développeur logiciel & Entrepreneur technologique',
      description: personalInfo.bio,
      url: SITE_URL,
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Université Gamal Abdel Nasser de Conakry (UGANC)',
      },
      sameAs: [
        'https://github.com/mamadou07toure07-ai',
      ],
      knowsAbout: [
        'Software Architecture',
        'Artificial Intelligence',
        'React',
        'Python',
        'Django',
        'Mobile Development',
        'Machine Learning',
        'PostgreSQL',
      ],
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'Guinée',
      },
    };

    script.textContent = JSON.stringify(jsonLdData);
  }, [pathname, currentSeo]);

  return null;
};
