import React from 'react';
import { homeTexts } from '@/data/personal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Introduction.module.scss';

export const Introduction: React.FC = () => {
  return (
    <section className={styles.introSection}>
      <div className={styles.container}>
        {/* Top Editorial Label */}
        <ScrollReveal direction="down">
          <div className={styles.eyebrow}>
            <span className={styles.redLine} />
            <span className={styles.monoTag}>[ {homeTexts.introduction.eyebrow} ]</span>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {/* Left Column: Giant Editorial Statement */}
          <ScrollReveal direction="right" delay={0.1}>
            <h2 className={styles.headline}>
              « {homeTexts.introduction.title} »
            </h2>
          </ScrollReveal>

          {/* Right Column: Narrative Paragraphs & Signature */}
          <div className={styles.narrativeCol}>
            <ScrollReveal direction="left" delay={0.2}>
              <p className={styles.paragraphLead}>
                {homeTexts.introduction.paragraphs[0]}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3}>
              <p className={styles.paragraphSecondary}>
                {homeTexts.introduction.paragraphs[1]}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.4}>
              <div className={styles.signatureBox}>
                <span className={styles.signatureTag}>APPROCHE ARCHITECTURALE</span>
                <p className={styles.signatureText}>
                  « {homeTexts.introduction.signature} »
                </p>
                <span className={styles.authorTag}>— Mamadou Touré</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
