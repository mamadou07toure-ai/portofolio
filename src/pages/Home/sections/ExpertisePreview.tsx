import React from 'react';
import { ArrowRight, Code2, Cpu, Layers, Rocket } from 'lucide-react';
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

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Top Row Header */}
        <div className={styles.header}>
          <div>
            <ScrollReveal direction="down">
              <span className={styles.monoTag}>// COMPÉTENCES FONDAMENTALES</span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className={styles.title}>Quatre domaines d'intervention</h2>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.2}>
            <Button
              to="/expertise"
              variant="secondary"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              Voir la stack technologique
            </Button>
          </ScrollReveal>
        </div>

        {/* 4 Domains Editorial Grid */}
        <div className={styles.grid}>
          {expertiseDomains.map((domain, index) => (
            <ScrollReveal
              key={domain.id}
              direction="up"
              delay={0.1 * (index + 1)}
              className={styles.cardWrapper}
            >
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.iconBox}>{getIcon(domain.icon)}</div>
                  <span className={styles.cardNumber}>0{index + 1}</span>
                </div>

                <h3 className={styles.cardTitle}>{domain.title}</h3>
                <p className={styles.cardDesc}>{domain.description}</p>

                <ul className={styles.itemList}>
                  {domain.items.map((item, i) => (
                    <li key={i} className={styles.item}>
                      <span className={styles.itemDot} />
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
            <span className={styles.stripTitle}>ÉCOSYSTÈME MAÎTRISÉ //</span>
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
