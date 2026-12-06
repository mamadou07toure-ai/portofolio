import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ui/ProjectCard/ProjectCard';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './FeaturedProjects.module.scss';

export const FeaturedProjects: React.FC = () => {
  // Only 2 Flagship Projects on Home: GALLEGN & CENTAMA IA
  const flagshipProjects = projects.filter((p) =>
    ['gallegn', 'centama-ia'].includes(p.id)
  );

  return (
    <section className={styles.section} id="projets-phares">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <ScrollReveal direction="down">
            <div className={styles.eyebrow}>
              <span className={styles.monoNumber}>03</span>
              <span className={styles.monoTag}>PROJETS PHARES · SÉLECTION</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <div className={styles.titleRow}>
              <div>
                <h2 className={styles.title}>
                  Projets phares
                </h2>
                <p className={styles.subtitle}>
                  Plateforme immobilière en production et solution mobile de cybersécurité par IA.
                </p>
              </div>

              <Button
                to="/projets"
                variant="secondary"
                size="md"
                icon={<ArrowRight size={16} />}
              >
                Explorer tous les projets (6)
              </Button>
            </div>
          </ScrollReveal>
        </div>

        {/* 2 Flagship Projects: Balanced 2-Columns Grid */}
        <div className={styles.flagshipGrid}>
          {flagshipProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={0.15 * (idx + 1)}
              className={styles.cardWrapper}
            >
              <ProjectCard project={project} featured={true} />
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Navigation Hint */}
        <ScrollReveal direction="up" delay={0.3} className={styles.bottomBar}>
          <div className={styles.bottomCard}>
            <div className={styles.bottomInfo}>
              <span className={styles.bottomBadge}>PORTFOLIO COMPLET</span>
              <p className={styles.bottomText}>
                Découvrez également BananaGuard, Chatbot CI-UGANC, Dev_Mapping et Smart e-Mairie dans le catalogue détaillé.
              </p>
            </div>
            <Button
              to="/projets"
              variant="primary"
              size="md"
              icon={<ArrowRight size={16} />}
            >
              Voir les 6 projets
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
