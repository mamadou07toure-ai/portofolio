import React from 'react';
import {
  Code2,
  Cpu,
  Layers,
  Rocket,
  Terminal,
  Database,
  Cloud,
  GitBranch,
} from 'lucide-react';
import { expertiseDomains, technologies } from '@/data/expertise';
import { renderTechLogo } from '@/components/ui/TechLogos';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import { Workflow } from '@/pages/Home/sections/Workflow';
import styles from './Expertise.module.scss';

export const Expertise: React.FC = () => {
  const getDomainIcon = (icon: string) => {
    switch (icon) {
      case 'code':
        return <Code2 size={26} />;
      case 'cpu':
        return <Cpu size={26} />;
      case 'layers':
        return <Layers size={26} />;
      case 'rocket':
      default:
        return <Rocket size={26} />;
    }
  };

  // Group technologies by family
  const frontendMobile = technologies.filter((t) =>
    ['React', 'React Native', 'JavaScript', 'TypeScript'].includes(t.name)
  );

  const backendFrameworks = technologies.filter((t) =>
    ['Python', 'Django REST Framework', 'PHP', 'Laravel', 'Kotlin', 'Java'].includes(t.name)
  );

  const databasesAI = technologies.filter((t) =>
    ['PostgreSQL', 'MySQL', 'Machine Learning', 'ONNX'].includes(t.name)
  );

  const devopsTools = technologies.filter((t) =>
    ['Docker', 'Nginx', 'DigitalOcean', 'Cloudinary', 'Git', 'GitHub'].includes(t.name)
  );

  return (
    <div className={styles.page}>
      {/* Page Hero Header */}
      <header className={styles.heroHeader}>
        <div className={styles.container}>
          <ScrollReveal direction="down">
            <span className={styles.monoTag}>SAVOIR-FAIRE &amp; INGÉNIERIE</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>Expertise &amp; Technologies</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Une approche méthodique combinant génie logiciel, intelligence artificielle appliquée et culture produit pour bâtir des solutions robustes et évolutives.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Section 1: Detailed Domains of Intervention */}
      <section className={styles.domainsSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.sectionHeading}>
              <span className={styles.sectionNumber}>01</span>
              <h2 className={styles.sectionTitle}>Domaines d'intervention</h2>
            </div>
          </ScrollReveal>

          <div className={styles.domainsGrid}>
            {expertiseDomains.map((domain, index) => (
              <ScrollReveal
                key={domain.id}
                direction="up"
                delay={0.1 * (index + 1)}
                className={styles.domainCardWrapper}
              >
                <div className={styles.domainCard}>
                  {/* Giant Watermark Number */}
                  <span className={styles.cardWatermark} aria-hidden="true">
                    0{index + 1}
                  </span>

                  <div className={styles.cardHeader}>
                    <div className={styles.iconBox}>{getDomainIcon(domain.icon)}</div>
                    <span className={styles.domainIndex}>DOMAINE · 0{index + 1}</span>
                  </div>

                  <h3 className={styles.domainTitle}>{domain.title}</h3>
                  <p className={styles.domainDesc}>{domain.description}</p>

                  <div className={styles.capabilitiesBox}>
                    <span className={styles.capTitle}>CAPACITÉS CONFIRMÉES :</span>
                    <ul className={styles.capList}>
                      {domain.items.map((item, idx) => (
                        <li key={idx} className={styles.capItem}>
                          <span className={styles.redDot} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Méthodologie d'Ingénierie de A à Z & IA Maîtrisée */}
      <Workflow sectionNumber="02" />

      {/* Section 3: Verified Technologies Grid (No artificial percentages) */}
      <section className={styles.techSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.sectionHeading}>
              <span className={styles.sectionNumber}>03</span>
              <div>
                <h2 className={styles.sectionTitle}>Technologies &amp; Écosystème</h2>
                <p className={styles.techNotice}>
                  Outils et technologies confirmés, mobilisés dans le cadre de réalisations concrètes et projets déployés.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Grouped Technology Clusters */}
          <div className={styles.techClusters}>
            {/* Cluster 1: Frontend & Mobile */}
            <div className={styles.clusterBlock}>
              <div className={styles.clusterTitleRow}>
                <Terminal size={18} className={styles.clusterIcon} />
                <h3 className={styles.clusterTitle}>Frontend &amp; Applications Mobiles</h3>
              </div>
              <div className={styles.techGrid}>
                {frontendMobile.map((t) => (
                  <div key={t.name} className={styles.techCard}>
                    <div className={styles.techLogoBox}>
                      {renderTechLogo(t.name, 36)}
                    </div>
                    <div className={styles.techCardContent}>
                      <span className={styles.techBadge}>CORE</span>
                      <h4 className={styles.techName}>{t.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cluster 2: Backend & Architectures */}
            <div className={styles.clusterBlock}>
              <div className={styles.clusterTitleRow}>
                <Code2 size={18} className={styles.clusterIcon} />
                <h3 className={styles.clusterTitle}>Backend &amp; Architectures d'API</h3>
              </div>
              <div className={styles.techGrid}>
                {backendFrameworks.map((t) => (
                  <div key={t.name} className={styles.techCard}>
                    <div className={styles.techLogoBox}>
                      {renderTechLogo(t.name, 36)}
                    </div>
                    <div className={styles.techCardContent}>
                      <span className={styles.techBadge}>SERVER</span>
                      <h4 className={styles.techName}>{t.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cluster 3: Données & Intelligence Artificielle */}
            <div className={styles.clusterBlock}>
              <div className={styles.clusterTitleRow}>
                <Database size={18} className={styles.clusterIcon} />
                <h3 className={styles.clusterTitle}>Bases de Données &amp; Intelligence Artificielle</h3>
              </div>
              <div className={styles.techGrid}>
                {databasesAI.map((t) => (
                  <div key={t.name} className={styles.techCard}>
                    <div className={styles.techLogoBox}>
                      {renderTechLogo(t.name, 36)}
                    </div>
                    <div className={styles.techCardContent}>
                      <span className={styles.techBadge}>DATA/AI</span>
                      <h4 className={styles.techName}>{t.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cluster 4: DevOps, Cloud & Outils */}
            <div className={styles.clusterBlock}>
              <div className={styles.clusterTitleRow}>
                <Cloud size={18} className={styles.clusterIcon} />
                <h3 className={styles.clusterTitle}>DevOps, Cloud &amp; Versioning</h3>
              </div>
              <div className={styles.techGrid}>
                {devopsTools.map((t) => (
                  <div key={t.name} className={styles.techCard}>
                    <div className={styles.techLogoBox}>
                      {renderTechLogo(t.name, 36)}
                    </div>
                    <div className={styles.techCardContent}>
                      <span className={styles.techBadge}>DEVOPS</span>
                      <h4 className={styles.techName}>{t.name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Expertise;
