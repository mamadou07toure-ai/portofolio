import React, { useState } from 'react';
import { ArrowRight, FileText, Send, Sparkles } from 'lucide-react';
import { personalInfo, homeTexts } from '@/data/personal';
import { Button } from '@/components/ui/Button/Button';
import { CVModal } from '@/components/ui/CVModal/CVModal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Hero.module.scss';

export const Hero: React.FC = () => {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left Editorial Text Content */}
        <div className={styles.textContent}>
          <ScrollReveal direction="down" delay={0.1}>
            <div className={styles.eyebrow}>
              <span className={styles.badgePulse}>
                <span className={styles.pulseDot} />
                FOUNDER &amp; PRODUCT BUILDER
              </span>
              <span className={styles.monoDivider}>//</span>
              <span className={styles.monoLocation}>{personalInfo.location}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h1 className={styles.title}>
              Mamadou
              <span className={styles.titleAccent}>
                {' '}Touré<span className={styles.redDot}>.</span>
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <p className={styles.position}>{homeTexts.hero.position}</p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4}>
            <div className={styles.sloganBox}>
              <p className={styles.slogan}>« {homeTexts.hero.slogan} »</p>
              <p className={styles.description}>{homeTexts.hero.description}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.5}>
            <div className={styles.actions}>
              <Button to="/projets" variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                {homeTexts.hero.ctaPrimary}
              </Button>
              <Button to="/contact" variant="secondary" size="lg" icon={<Send size={16} />}>
                {homeTexts.hero.ctaSecondary}
              </Button>
              <Button
                variant="ghost"
                size="md"
                onClick={() => setIsCVOpen(true)}
                icon={<FileText size={16} />}
              >
                Consulter mon CV
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.6}>
            <div className={styles.availabilityStrip}>
              <Sparkles size={14} className={styles.availabilityIcon} />
              <span>{personalInfo.availability}</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Editorial Portrait Composition */}
        <div className={styles.portraitWrapper}>
          <ScrollReveal direction="left" delay={0.3} className={styles.revealBox}>
            <div className={styles.portraitFrame}>
              <img
                src="/assets/profile/portrait.jpg"
                alt="Portrait professionnel de Mamadou Touré"
                className={styles.portraitImg}
                width="600"
                height="800"
              />

              {/* Architectural Corner Accents */}
              <div className={`${styles.corner} ${styles.cornerTL}`} />
              <div className={`${styles.corner} ${styles.cornerTR}`} />
              <div className={`${styles.corner} ${styles.cornerBL}`} />
              <div className={`${styles.corner} ${styles.cornerBR}`} />

              {/* Editorial Tag Bottom */}
              <div className={styles.portraitBadge}>
                <span className={styles.badgeLabel}>MAMADOU TOURÉ</span>
                <span className={styles.badgeName}>M.TOURE</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Interactive CV Document Viewer Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </section>
  );
};
