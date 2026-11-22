import React from 'react';
import { ArrowRight, Award, GraduationCap, Briefcase, Rocket } from 'lucide-react';
import { keyMilestones } from '@/data/timeline';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './JourneyPreview.module.scss';

export const JourneyPreview: React.FC = () => {
  const getBadgeIcon = (badge: string) => {
    if (badge.includes('Récompense')) return <Award size={16} />;
    if (badge.includes('Académique')) return <GraduationCap size={16} />;
    if (badge.includes('Produit')) return <Rocket size={16} />;
    return <Briefcase size={16} />;
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <ScrollReveal direction="down">
              <span className={styles.monoTag}>// CHRONOLOGIE &amp; ÉVOLUTION</span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className={styles.title}>Aperçu du parcours</h2>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.2}>
            <Button
              to="/parcours"
              variant="secondary"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              Découvrir la timeline complète (2023–2026)
            </Button>
          </ScrollReveal>
        </div>

        {/* Milestones Grid */}
        <div className={styles.milestonesGrid}>
          {keyMilestones.map((milestone, idx) => (
            <ScrollReveal
              key={milestone.title}
              direction="up"
              delay={0.1 * (idx + 1)}
              className={styles.cardWrapper}
            >
              <div className={styles.milestoneCard}>
                <div className={styles.badgeRow}>
                  <span className={styles.badge}>
                    {getBadgeIcon(milestone.badge)}
                    {milestone.badge}
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{milestone.title}</h3>
                <p className={styles.teamText}>{milestone.team}</p>
                <p className={styles.description}>{milestone.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
