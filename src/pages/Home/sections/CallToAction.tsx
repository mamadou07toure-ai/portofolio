import React from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { homeTexts } from '@/data/personal';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './CallToAction.module.scss';

export const CallToAction: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.ctaBox}>
          {/* Architectural Accents */}
          <div className={styles.accentGlow} />
          <div className={styles.topBar}>
            <span className={styles.monoTag}>// PRÊT POUR LE PROCHAIN DÉFI</span>
            <span className={styles.statusBadge}>● DISPONIBLE</span>
          </div>

          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.title}>{homeTexts.cta.title}</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>{homeTexts.cta.text}</p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <div className={styles.actions}>
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                icon={<Send size={18} />}
              >
                {homeTexts.cta.button}
              </Button>
              <Button
                to="/projets"
                variant="secondary"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Explorer mes travaux
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
