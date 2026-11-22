import React from 'react';
import { stats } from '@/data/personal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Stats.module.scss';

export const Stats: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <ScrollReveal direction="down">
          <div className={styles.header}>
            <span className={styles.monoTag}>// INDICATEURS VÉRIFIÉS</span>
            <h2 className={styles.title}>En quelques chiffres</h2>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {stats.map((stat, idx) => (
            <ScrollReveal
              key={stat.label}
              direction="up"
              delay={0.1 * (idx + 1)}
              className={styles.statBoxWrapper}
            >
              <div className={styles.statBox}>
                <div className={styles.valueRow}>
                  <span className={styles.value}>{stat.value}</span>
                  {stat.suffix && (
                    <span className={styles.suffix}>{stat.suffix}</span>
                  )}
                </div>
                <div className={styles.accentLine} />
                <p className={styles.label}>{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
