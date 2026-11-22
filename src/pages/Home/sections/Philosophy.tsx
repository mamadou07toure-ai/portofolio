import React from 'react';
import { homeTexts } from '@/data/personal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Philosophy.module.scss';

export const Philosophy: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal direction="down">
          <div className={styles.badgeWrap}>
            <span className={styles.monoTag}>// PHILOSOPHIE &amp; CONVICTIONS</span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <blockquote className={styles.quote}>
            « {homeTexts.philosophy.text} »
          </blockquote>
        </ScrollReveal>

        {/* 4 Steps of Approach */}
        <div className={styles.stepsGrid}>
          {[
            { step: 'Imaginer.', img: '/assets/illustrations/philosophy-imaginer.svg' },
            { step: 'Comprendre.', img: '/assets/illustrations/philosophy-comprendre.svg' },
            { step: 'Concevoir.', img: '/assets/illustrations/philosophy-concevoir.svg' },
            { step: 'Faire évoluer.', img: '/assets/illustrations/philosophy-evoluer.svg' },
          ].map((item, index) => (
            <ScrollReveal
              key={item.step}
              direction="up"
              delay={0.1 * (index + 1)}
              className={styles.stepCol}
            >
              <div className={styles.stepBox}>
                <div className={styles.stepArtWrap}>
                  <img
                    src={item.img}
                    alt={item.step}
                    className={styles.stepArt}
                    width="160"
                    height="90"
                    loading="lazy"
                  />
                </div>
                <span className={styles.stepIndex}>0{index + 1}</span>
                <span className={styles.stepLine} />
                <h3 className={styles.stepTitle}>{item.step}</h3>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
