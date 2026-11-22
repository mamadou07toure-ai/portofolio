import React from 'react';
import { ArrowRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/ui/ProjectCard/ProjectCard';
import { Button } from '@/components/ui/Button/Button';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './FeaturedProjects.module.scss';

export const FeaturedProjects: React.FC = () => {
  // 3 Major Featured Projects
  const majorProjects = projects.filter((p) =>
    ['gallegn', 'centama-ia', 'chatbot-ci-uganc'].includes(p.id)
  );

  // 3 Secondary Featured Projects
  const secondaryProjects = projects.filter((p) =>
    ['banana-guard', 'dev-mapping', 'smart-e-mairie'].includes(p.id)
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <ScrollReveal direction="down">
            <div className={styles.eyebrow}>
              <span className={styles.redDot} />
              <span className={styles.monoTag}>SÉLECTION DE RÉALISATIONS</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <div className={styles.titleRow}>
              <h2 className={styles.title}>
                Projets majeurs &amp; innovations
              </h2>
              <Button
                to="/projets"
                variant="secondary"
                size="md"
                icon={<ArrowRight size={16} />}
              >
                Explorer tous les projets (8)
              </Button>
            </div>
          </ScrollReveal>
        </div>

        {/* 3 Major Projects Grid (Large Viewport) */}
        <div className={styles.majorGrid}>
          {majorProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={0.1 * (idx + 1)}
              className={styles.majorCardWrapper}
            >
              <ProjectCard project={project} featured={true} />
            </ScrollReveal>
          ))}
        </div>

        {/* Secondary Section Header */}
        <div className={styles.secondaryHeader}>
          <ScrollReveal direction="up">
            <span className={styles.secondaryTitle}>
              AUTRES RÉALISATIONS SIGNIFICATIVES
            </span>
            <div className={styles.dividerLine} />
          </ScrollReveal>
        </div>

        {/* 3 Secondary Projects Grid (Compact 3-columns) */}
        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction="up"
              delay={0.1 * (idx + 1)}
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal direction="up" delay={0.2} className={styles.bottomCta}>
          <Button
            to="/projets"
            variant="ghost"
            size="lg"
            icon={<ArrowRight size={18} />}
          >
            Accéder au catalogue complet des réalisations
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
};
