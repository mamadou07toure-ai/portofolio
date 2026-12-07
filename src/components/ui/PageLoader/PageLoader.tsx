import React from 'react';
import styles from './PageLoader.module.scss';

/**
 * Modern route transition fallback:
 * - Slim top progress bar (GitHub / Linear style)
 * - Subtle layout skeleton matching the site's unified header & card grid
 */
export const PageLoader: React.FC = () => {
  return (
    <div
      className={styles.wrapper}
      role="status"
      aria-busy="true"
      aria-label="Chargement de la page"
    >
      {/* Top Progress Bar */}
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressBar} />
      </div>

      {/* Header Skeleton matching subpage heroHeader */}
      <div className={styles.headerSkeleton}>
        <div className={styles.container}>
          <div className={`${styles.bone} ${styles.boneTag}`} />
          <div className={`${styles.bone} ${styles.boneTitle}`} />
          <div className={`${styles.bone} ${styles.boneSubtitle}`} />
          <div className={`${styles.bone} ${styles.boneSubtitleShort}`} />
        </div>
      </div>

      {/* Cards Grid Skeleton */}
      <div className={styles.bodySkeleton}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {[0, 1].map((idx) => (
              <div key={idx} className={styles.cardSkeleton}>
                <div className={styles.cardTop}>
                  <div className={`${styles.bone} ${styles.boneIcon}`} />
                  <div className={`${styles.bone} ${styles.boneBadge}`} />
                </div>
                <div className={`${styles.bone} ${styles.boneCardTitle}`} />
                <div className={`${styles.bone} ${styles.boneLine}`} />
                <div className={`${styles.bone} ${styles.boneLineShort}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
