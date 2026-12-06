import React from 'react';
import { ArrowRight, Award, GraduationCap, Code2, Server, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './JourneyPreview.module.scss';

interface TrajectoryMilestone {
  year: string;
  badge: string;
  title: string;
  institution: string;
  description: string;
  icon: React.ReactNode;
  isCurrent?: boolean;
}

const milestones: TrajectoryMilestone[] = [
  {
    year: '2023',
    badge: 'Fondations',
    title: 'Sciences & Algorithmique',
    institution: 'UGANC',
    description:
      'Structures de données, logique mathématique et fondations du génie logiciel.',
    icon: <GraduationCap size={18} />,
  },
  {
    year: '2024',
    badge: 'Pratique',
    title: 'Développement Web & Mobile',
    institution: 'Projets & Pratique',
    description:
      'Applications concrètes, maîtrise de Git, React et premières architectures d\'API.',
    icon: <Code2 size={18} />,
  },
  {
    year: '2025',
    badge: 'Fullstack',
    title: 'Ingénierie & Backend',
    institution: 'Django REST & SQL',
    description:
      'Modélisation de données, API RESTful sécurisées et conteneurisation Docker.',
    icon: <Server size={18} />,
  },
  {
    year: '2026',
    badge: 'Production & IA',
    title: 'Production & Distinction',
    institution: 'GALLEGN · CENTAMA IA',
    description:
      'Déploiement de gallegn.com, IA appliquée et 3e Prix Orange Summer Challenge.',
    icon: <Sparkles size={18} />,
    isCurrent: true,
  },
];

export const JourneyPreview: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.headerText}>
            <ScrollReveal direction="down">
              <div className={styles.eyebrow}>
                <span className={styles.monoNumber}>05</span>
                <span className={styles.monoTag}>PARCOURS &amp; TRAJECTOIRE</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <h2 className={styles.title}>Progression &amp; Réalisations</h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
              <p className={styles.subtitle}>
                Des bases académiques à l'UGANC jusqu'aux produits en production et récompenses nationales.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.2} className={styles.headerAction}>
            <Button
              to="/parcours"
              variant="secondary"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              Parcours complet
            </Button>
          </ScrollReveal>
        </div>

        {/* 4-Step Trajectory Grid */}
        <div className={styles.timelineGrid}>
          {milestones.map((item, index) => (
            <ScrollReveal
              key={item.year}
              direction="up"
              delay={0.1 + index * 0.08}
              className={`${styles.cardWrap} ${item.isCurrent ? styles.currentWrap : ''}`}
            >
              <div className={`${styles.milestoneCard} ${item.isCurrent ? styles.currentCard : ''}`}>
                {/* Background Giant Watermark (like reference) */}
                <span className={styles.cardWatermark} aria-hidden="true">
                  {item.year.slice(-2)}
                </span>

                <div className={styles.cardHeader}>
                  <span className={styles.yearNumber}>{item.year}</span>
                  <div className={styles.badgeWrap}>
                    <span className={`${styles.badge} ${item.isCurrent ? styles.currentBadge : ''}`}>
                      {item.badge}
                    </span>
                  </div>
                </div>

                <div className={styles.iconBox}>{item.icon}</div>

                <h3 className={styles.milestoneTitle}>{item.title}</h3>
                <span className={styles.institution}>{item.institution}</span>
                <p className={styles.description}>{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Spotlight Distinction Banner */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className={styles.spotlightBanner}>
            <div className={styles.spotlightIconBox}>
              <Award size={22} />
            </div>
            <div className={styles.spotlightContent}>
              <span className={styles.spotlightTag}>DISTINCTION &amp; PRODUCTION 2026</span>
              <p className={styles.spotlightText}>
                <strong>3e Prix Orange Summer Challenge</strong> (Projet CENTAMA IA) · Plateforme immobilière <strong>GALLEGN</strong> déployée et active en production sur <em>gallegn.com</em>.
              </p>
            </div>
            <div className={styles.spotlightAction}>
              <Button
                to="/parcours"
                variant="ghost"
                size="sm"
                icon={<ArrowRight size={14} />}
              >
                Détails du parcours
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
