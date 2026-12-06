import React from 'react';
import { ArrowRight, Code2, Cpu, Layers, Rocket, CheckCircle2 } from 'lucide-react';
import { expertiseDomains } from '@/data/expertise';
import { renderTechLogo } from '@/components/ui/TechLogos';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './ExpertisePreview.module.scss';

export const ExpertisePreview: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return <Code2 size={24} />;
      case 'cpu':
        return <Cpu size={24} />;
      case 'layers':
        return <Layers size={24} />;
      case 'rocket':
      default:
        return <Rocket size={24} />;
    }
  };

  const domainTags: Record<string, string> = {
    'software-dev': 'CORE ARCHITECTURE',
    'artificial-intelligence': 'IA APPLIQUÉE & ML',
    'product-design': 'PRODUIT & SYSTÈMES',
    'tech-entrepreneurship': 'IMPACT & VENTURE',
  };

  return (
    <section className={styles.section} id="expertise-apercu">
      <div className={styles.container}>
        {/* Top Row Header */}
        <div className={styles.header}>
          <div>
            <ScrollReveal direction="down">
              <div className={styles.eyebrow}>
                <span className={styles.monoNumber}>04</span>
                <span className={styles.monoTag}>CHAMP D'INTERVENTION &amp; EXPERTISE</span>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className={styles.title}>Quatre piliers d'ingénierie</h2>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.2}>
            <Button
              to="/expertise"
              variant="secondary"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              Expertise complète
            </Button>
          </ScrollReveal>
        </div>

        {/* 4 Domains Architectural Cards (Clean, Human, No AI JPEGs) */}
        <div className={styles.grid}>
          {expertiseDomains.map((domain, index) => (
            <ScrollReveal
              key={domain.id}
              direction="up"
              delay={0.1 * (index + 1)}
              className={styles.cardWrapper}
            >
              <div className={styles.card}>
                {/* Background Giant Watermark Number (matching user's reference design) */}
                <span className={styles.cardWatermark} aria-hidden="true">
                  0{index + 1}
                </span>

                <div className={styles.cardTopRow}>
                  <div className={styles.iconBox}>{getIcon(domain.icon)}</div>
                  <span className={styles.domainTag}>{domainTags[domain.id]}</span>
                </div>

                <h3 className={styles.cardTitle}>{domain.title}</h3>
                <p className={styles.cardDesc}>{domain.description}</p>

                <div className={styles.divider} />

                <ul className={styles.itemList}>
                  {domain.items.map((item, i) => (
                    <li key={i} className={styles.item}>
                      <span className={styles.itemIndicator} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Featured Real Tech Logos Strip */}
        <ScrollReveal direction="up" delay={0.3} className={styles.techStripWrapper}>
          <div className={styles.techStrip}>
            <span className={styles.stripTitle}>ÉCOSYSTÈME MAÎTRISÉ EN PRODUCTION</span>
            <div className={styles.stripLogos}>
              {[
                { name: 'React', label: 'React' },
                { name: 'React Native', label: 'React Native' },
                { name: 'Python', label: 'Python' },
                { name: 'Django', label: 'Django REST' },
                { name: 'TypeScript', label: 'TypeScript' },
                { name: 'PostgreSQL', label: 'PostgreSQL' },
                { name: 'Docker', label: 'Docker' },
                { name: 'Machine Learning', label: 'ML / ONNX' },
              ].map((tech) => (
                <div key={tech.name} className={styles.stripItem} title={tech.label}>
                  <span className={styles.stripLogoIcon}>{renderTechLogo(tech.name, 22)}</span>
                  <span className={styles.stripItemName}>{tech.label}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
