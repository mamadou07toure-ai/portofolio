import React, { useState } from 'react';
import { projects, projectCategories } from '@/data/projects';
import { ProjectCategory } from '@/types';
import { ProjectCard } from '@/components/ui/ProjectCard/ProjectCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Projects.module.scss';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  // Filter projects by category and sort from newest to oldest
  const filteredProjects = projects
    .filter((p) => p.category.includes(activeCategory))
    .sort((a, b) => b.year - a.year || a.order - b.order);

  return (
    <div className={styles.page}>
      <header className={styles.heroHeader}>
        <div className={styles.container}>
          <ScrollReveal direction="down">
            <span className={styles.monoTag}>// PORTFOLIO DES RÉALISATIONS</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>
              Projets &amp; Systèmes Logiciels
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Une sélection de plateformes déployées, solutions mobiles et modèles d'intelligence artificielle conçus pour répondre à des problématiques réelles.
            </p>
          </ScrollReveal>

          {/* Category Navigation Pills */}
          <ScrollReveal direction="up" delay={0.3}>
            <nav className={styles.categoryNav} aria-label="Catégories de projets">
              {projectCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as ProjectCategory)}
                    className={`${styles.catButton} ${isActive ? styles.active : ''}`}
                    aria-pressed={isActive}
                  >
                    <span>{cat.label}</span>
                    {isActive && <span className={styles.activeDot} />}
                  </button>
                );
              })}
            </nav>
          </ScrollReveal>
        </div>
      </header>

      {/* Projects Grid */}
      <section className={styles.projectsSection}>
        <div className={styles.container}>
          <div className={styles.counterRow}>
            <span className={styles.counterText}>
              AFFICHAGE : {filteredProjects.length} PROJET{filteredProjects.length > 1 ? 'S' : ''}
            </span>
          </div>

          <div className={styles.grid}>
            {filteredProjects.map((project, idx) => (
              <ScrollReveal
                key={project.id}
                direction="up"
                delay={0.08 * (idx + 1)}
              >
                <ProjectCard
                  project={project}
                  featured={project.featured}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
