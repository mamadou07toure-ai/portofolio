import React from 'react';
import { ExternalLink, Globe, Smartphone, Bot, Server, Lock } from 'lucide-react';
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

  // Helper for device category icons
  const renderCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'web':
        return (
          <span key={cat} title="Application Web">
            <Globe size={15} />
          </span>
        );
      case 'mobile':
        return (
          <span key={cat} title="Application Mobile">
            <Smartphone size={15} />
          </span>
        );
      case 'ai':
        return (
          <span key={cat} title="Intelligence Artificielle">
            <Bot size={15} />
          </span>
        );
      case 'platform':
        return (
          <span key={cat} title="Plateforme / Cloud">
            <Server size={15} />
          </span>
        );
      default:
        return null;
    }
  };

  const getCategoryLabel = () => {
    if (project.category.includes('ai')) return 'IA & Cybersécurité';
    if (project.category.includes('platform')) return 'Plateforme Web & Cloud';
    if (project.category.includes('mobile')) return 'Application Mobile';
    return 'Système Web';
  };

  return (
    <article
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      data-cursor="pointer"
    >
      {/* Ultra-Compact Architectural Tech Header Banner (No duplicate title, sleek & minimalist) */}
      <div className={styles.mediaContainer}>
        <div className={styles.mockupBox}>
          {/* Subtle Accent Glow */}
          <div className={styles.mockupGlow} />

          {/* Background Giant Watermark Number */}
          <span className={styles.watermarkNumber} aria-hidden="true">
            {String(project.order).padStart(2, '0')}
          </span>

          {/* Technical Grid Pattern */}
          <div className={styles.mockupGrid} />

          {/* Top Row: System Indicator & Category */}
          <div className={styles.mockupTopRow}>
            <div className={styles.terminalIndicator}>
              <span className={styles.terminalDot} />
              <span className={styles.mockupCategory}>{getCategoryLabel()}</span>
            </div>

            <span className={styles.mockupCounter}>
              {String(project.order).padStart(2, '0')} / 06
            </span>
          </div>

          {/* Bottom Bar inside Mockup: Badges & Category Devices */}
          <div className={styles.mockupBottomRow}>
            <div className={styles.metaBadges}>
              <Tag variant="red" size="sm">
                {project.year}
              </Tag>
              {featured && (
                <Tag variant="default" size="sm">
                  ★ Phare
                </Tag>
              )}
            </div>

            <div className={styles.mockupIcons}>
              {project.category
                .filter((c) => c !== 'all')
                .slice(0, 3)
                .map((cat) => renderCategoryIcon(cat))}
            </div>
          </div>
        </div>
      </div>

      {/* Information Content */}
      <div className={styles.content}>
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <span className={styles.projectNumber}>{String(project.order).padStart(2, '0')}</span>
            <h3 className={styles.title}>{project.name}</h3>
          </div>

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
            {!project.links.some((l) => l.type === 'github') && (
              <span
                className={styles.privateBadge}
                title="Code source privé"
                aria-label={`Code source privé pour ${project.name}`}
              >
                <Lock size={13} />
                <span className={styles.linkText}>Code privé</span>
              </span>
            )}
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
