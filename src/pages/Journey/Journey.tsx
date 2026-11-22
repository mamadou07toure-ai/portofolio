import React from 'react';
import { Award, GraduationCap, Rocket, CheckCircle2, Clock } from 'lucide-react';
import { timelineEvents, keyMilestones } from '@/data/timeline';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Journey.module.scss';

export const Journey: React.FC = () => {
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.heroHeader}>
        <div className={styles.container}>
          <ScrollReveal direction="down">
            <span className={styles.monoTag}>// ÉVOLUTION RÉELLE &amp; ACQUIS</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>Parcours &amp; Trajectoire</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Une progression méthodique débutée en 2023 à l'UGANC, jalonnée de réalisations concrètes, d'approfondissements continus et d'initiatives entrepreneuriales.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Key Milestones Highlight Cards */}
      <section className={styles.milestonesSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <span className={styles.sectionMono}>REPÈRES FONDAMENTAUX</span>
            <h2 className={styles.sectionTitle}>Événements Marquants</h2>
          </ScrollReveal>

          <div className={styles.milestonesGrid}>
            {keyMilestones.map((m, idx) => (
              <ScrollReveal
                key={m.title}
                direction="up"
                delay={0.1 * (idx + 1)}
                className={styles.mCardWrapper}
              >
                <div className={styles.mCard}>
                  <span className={styles.mBadge}>{m.badge}</span>
                  <h3 className={styles.mTitle}>{m.title}</h3>
                  <span className={styles.mTeam}>{m.team}</span>
                  <p className={styles.mDesc}>{m.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Editorial Timeline (2026 down to 2023) */}
      <section className={styles.timelineSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <span className={styles.sectionMono}>HISTORIQUE CHRONOLOGIQUE</span>
            <h2 className={styles.sectionTitle}>Timeline d'apprentissage &amp; réalisations</h2>
          </ScrollReveal>

          <div className={styles.timelineWrapper}>
            <div className={styles.timelineBar} />

            {timelineEvents.map((event, index) => (
              <ScrollReveal
                key={event.id}
                direction={index % 2 === 0 ? 'right' : 'left'}
                delay={0.1}
                className={`${styles.timelineEntry} ${
                  index % 2 === 0 ? styles.even : styles.odd
                }`}
              >
                {/* Year Marker */}
                <div className={styles.markerCol}>
                  <div className={styles.yearBadge}>{event.year}</div>
                  <div className={styles.markerDot} />
                </div>

                {/* Event Content Card */}
                <div className={styles.eventCard}>
                  <div className={styles.eventHeader}>
                    <span className={styles.eventYearLabel}>ANNÉE {event.year}</span>
                    <h3 className={styles.eventTitle}>{event.title}</h3>
                  </div>

                  <p className={styles.eventDesc}>{event.description}</p>

                  {event.highlights && (
                    <div className={styles.highlightsBox}>
                      <span className={styles.hlTitle}>FAITS NOTABLES &amp; COMPÉTENCES :</span>
                      <ul className={styles.hlList}>
                        {event.highlights.map((h, i) => (
                          <li key={i} className={styles.hlItem}>
                            <CheckCircle2 size={14} className={styles.hlIcon} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Status Notice */}
      <section className={styles.noticeSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.noticeBox}>
              <Clock size={24} className={styles.noticeIcon} />
              <div className={styles.noticeContent}>
                <h3 className={styles.noticeTitle}>Statut &amp; Transparence Professionnelle</h3>
                <p className={styles.noticeText}>
                  À ce jour, le profil est axé sur la conception de projets académiques d'envergure, de réalisations personnelles déployées (GALLEGN) et de distinctions d'innovation (Orange Summer Challenge 2026). Aucune expérience salariale en entreprise formelle n'est mentionnée, garantissant l'intégrité et la sincérité des informations présentées.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Journey;
