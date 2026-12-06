import React from 'react';
import { ArrowRight, Send, MapPin } from 'lucide-react';
import { personalInfo, homeTexts } from '@/data/personal';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Hero.module.scss';

export const Hero: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left Editorial Text Content */}
        <div className={styles.textContent}>
          <ScrollReveal direction="down" delay={0.1}>
            <p className={styles.greeting}>Mamadou Touré</p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.15}>
            <h1 className={styles.title}>
              Développeur Logiciel &amp; IA
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.25}>
            <p className={styles.leadDescription}>
              Je conçois et déploie des applications web, mobiles et des solutions d'intelligence artificielle en production réelle.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.35}>
            <div className={styles.locationBadge}>
              <MapPin size={13} className={styles.locationIcon} />
              <span>Conakry, Guinée</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.45}>
            <div className={styles.actions}>
              <Button to="/projets" variant="primary" size="md" icon={<ArrowRight size={16} />}>
                Projets
              </Button>
              <Button to="/contact" variant="secondary" size="md" icon={<Send size={15} />}>
                Contact
              </Button>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Organic Borderless Portrait */}
        <div className={styles.portraitWrapper}>
          <ScrollReveal direction="left" delay={0.25} className={styles.revealBox}>
            <div className={styles.photoContainer}>
              {/* Subtle ambient lighting behind the portrait */}
              <div className={styles.photoAmbientGlow} />
              
              {/* The clean transparent portrait image */}
              <img
                src="/assets/profile/portrait.png"
                alt="Mamadou Touré"
                className={styles.portraitImg}
                width="819"
                height="1024"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
