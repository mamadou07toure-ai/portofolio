import React from 'react';
import { ArrowRight, Send, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button/Button';
import styles from './Hero.module.scss';

export const Hero: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left Editorial Text Content — immediately visible for instant LCP */}
        <div className={styles.textContent}>
          <p className={styles.greeting}>Mamadou Touré</p>

          <h1 className={styles.title}>
            Développeur Logiciel &amp; IA
          </h1>

          <p className={styles.leadDescription}>
            Je conçois et déploie des applications web, mobiles et des solutions d'intelligence artificielle en production réelle.
          </p>

          <div className={styles.locationBadge}>
            <MapPin size={13} className={styles.locationIcon} />
            <span>Conakry, Guinée</span>
          </div>

          <div className={styles.actions}>
            <Button to="/projets" variant="primary" size="md" icon={<ArrowRight size={16} />}>
              Projets
            </Button>
            <Button to="/contact" variant="secondary" size="md" icon={<Send size={15} />}>
              Contact
            </Button>
          </div>
        </div>

        {/* Right Organic Borderless Portrait */}
        <div className={styles.portraitWrapper}>
          <div className={styles.revealBox}>
            <div className={styles.photoContainer}>
              {/* Subtle ambient lighting behind the portrait */}
              <div className={styles.photoAmbientGlow} />

              {/* Lightweight WebP portrait with PNG fallback */}
              <picture style={{ display: 'contents' }}>
                <source srcSet="/assets/profile/portrait.webp" type="image/webp" />
                <img
                  src="/assets/profile/portrait.png"
                  alt="Mamadou Touré"
                  className={styles.portraitImg}
                  width="819"
                  height="1024"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
