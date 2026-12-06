import React from 'react';
import { Compass, Cpu, Layers, GitMerge } from 'lucide-react';
import { homeTexts } from '@/data/personal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Philosophy.module.scss';

export const Philosophy: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal direction="down">
          <div className={styles.badgeWrap}>
            <span className={styles.monoTag}>PHILOSOPHIE &amp; CONVICTIONS</span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <blockquote className={styles.quote}>
            « {homeTexts.philosophy.text} »
          </blockquote>
        </ScrollReveal>

        {/* 4 Pillars of Engineering Approach */}
        <div className={styles.stepsGrid}>
          {[
            {
              step: 'Imaginer.',
              phase: 'PHASE 01',
              desc: 'Identifier les opportunités réelles, formaliser les cas d\'usage et projeter la vision produit.',
              icon: <Compass size={22} />,
            },
            {
              step: 'Comprendre.',
              phase: 'PHASE 02',
              desc: 'Immersion terrain & analyse approfondie du problème avant d\'écrire la moindre ligne de code.',
              icon: <Cpu size={22} />,
            },
            {
              step: 'Concevoir.',
              phase: 'PHASE 03',
              desc: 'Architecture modulaire, modèles relationnels stricts, contrats d\'API et sécurité by design.',
              icon: <Layers size={22} />,
            },
            {
              step: 'Faire évoluer.',
              phase: 'PHASE 04',
              desc: 'Déploiement en production réelle, supervision proactive et itérations guidées par l\'usage.',
              icon: <GitMerge size={22} />,
            },
          ].map((item, index) => (
            <ScrollReveal
              key={item.step}
              direction="up"
              delay={0.1 * (index + 1)}
              className={styles.stepCol}
            >
              <div className={styles.stepBox}>
                <div className={styles.stepIconWrap}>
                  {item.icon}
                </div>
                <span className={styles.stepIndex}>{item.phase}</span>
                <span className={styles.stepLine} />
                <h3 className={styles.stepTitle}>{item.step}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Editorial Poster Feature inspired by 'Earn the Flag' */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className={styles.flagBanner}>
            <div className={styles.flagContent}>
              <span className={styles.flagBadge}>RÉFLEXION &amp; IMPACT</span>
              <h3 className={styles.flagTitle}>Penser autrement. Construire intelligemment.</h3>
              <p className={styles.flagText}>
                « Tout le monde veut le drapeau, mais peu respectent le chemin. Chaque étape compte. »
              </p>
              <div className={styles.flagMeta}>
                <span>MAMADOU TOURÉ</span>
                <span>·</span>
                <span>CONCEPTION NUMÉRIQUE À FORT IMPACT</span>
              </div>
            </div>
            <div className={styles.flagPosterWrap}>
              <img
                src="/assets/illustrations/earn-the-flag-fr.svg"
                alt="Affiche architecturale — Mériter le Drapeau"
                className={styles.flagPoster}
                loading="lazy"
                width="380"
                height="500"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
