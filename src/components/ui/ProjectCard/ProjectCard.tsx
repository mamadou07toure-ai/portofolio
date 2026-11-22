import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { Project } from '@/types';
import { Tag } from '../Tag/Tag';
import { renderTechLogo } from '@/components/ui/TechLogos';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
}) => {
  const primaryLink = project.links.find((l) => l.type === 'website') || project.links[0];
  const githubLink = project.links.find((l) => l.type === 'github');

  return (
    <article
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      data-cursor="pointer"
    >
      {/* Media Viewport with subtle zoom on hover */}
      <div className={styles.mediaContainer}>
        <img
          src={project.image}
          alt={project.imageAlt}
          className={styles.image}
          loading="lazy"
          width="800"
          height="500"
        />
        <div className={styles.overlay} />

        {/* Floating Category & Year Badges */}
        <div className={styles.topBadges}>
          <Tag variant="red" size="sm">
            {project.year}
          </Tag>
          {featured && (
            <Tag variant="default" size="sm">
              ★ Projet Majeur
            </Tag>
          )}
        </div>

        {/* Quick External Link Arrow if exists */}
        {primaryLink && (
          <a
            href={primaryLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cornerAction}
            aria-label={`Ouvrir ${project.name}`}
          >
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>

      {/* Information Content */}
      <div className={styles.content}>
        <header className={styles.header}>
          <h3 className={styles.title}>{project.name}</h3>
          <div className={styles.actions}>
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                title={link.label}
                aria-label={`${link.label} de ${project.name}`}
              >
                {link.type === 'github' ? (
                  <GithubIcon size={16} />
                ) : (
                  <ExternalLink size={16} />
                )}
                <span className={styles.linkText}>{link.label}</span>
              </a>
            ))}
          </div>
        </header>

        <p className={styles.description}>{project.shortDescription}</p>

        {/* Technologies Pills */}
        <div className={styles.techList}>
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className={styles.techPill}>
              <span className={styles.techPillIcon}>{renderTechLogo(tech, 13)}</span>
              <span>{tech}</span>
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className={styles.techPillMore}>
              +{project.technologies.length - 5}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
