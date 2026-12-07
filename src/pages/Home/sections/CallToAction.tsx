import React from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { WhatsappIcon } from '@/components/ui/Icons';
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
            <span className={styles.monoTag}>COLLABORATION &amp; CONTACT</span>
          </div>

          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.title}>Un projet ou une opportunité ?</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Disponible pour échanger sur vos défis techniques et construire des solutions concrètes.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <div className={styles.actions}>
              <Button
                to="/contact"
                variant="light"
                size="md"
                className={styles.ctaPrimaryBtn}
                icon={<Send size={16} />}
              >
                Envoyer un message
              </Button>
              <a
                href="https://wa.me/224621511877"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappIconBtn}
                title="Discuter sur WhatsApp"
                aria-label="Discuter sur WhatsApp"
              >
                <WhatsappIcon size={20} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
