import React from 'react';
import {
  Award,
  GraduationCap,
  Rocket,
  CheckCircle2,
  Clock,
  Terminal,
  GitBranch,
  Server,
  Cpu,
  ArrowRight,
  Check,
} from 'lucide-react';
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
            <span className={styles.monoTag}>ÉVOLUTION RÉELLE &amp; ACQUIS</span>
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

      {/* Schematic Circuit Blueprint Track */}
      <section className={styles.schematicSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.schematicCard}>
              <div className={styles.schematicHeader}>
                <div className={styles.schematicTitleWrap}>
                  <Terminal size={15} className={styles.schematicIcon} />
                  <span className={styles.schematicTitle}>CYCLE SYSTÈME · SYNTHÈSE D'ÉVOLUTION 2023 — 2026</span>
                </div>
                <div className={styles.schematicStatusPill}>
                  <span className={styles.livePulse} />
                  <span>CYCLE 04 EN COURS · EXPANSION CONTINUE</span>
                </div>
              </div>

              <div className={styles.schematicPipeline}>
                <div className={styles.pipelineFlow}>
                  {[
                    {
                      year: '2023',
                      phase: 'PHASE 01',
                      label: 'Fondations Informatiques',
                      inst: 'UGANC · Licence Logiciel',
                      status: 'ACQUIS',
                      icon: <GraduationCap size={16} />,
                    },
                    {
                      year: '2024',
                      phase: 'PHASE 02',
                      label: 'Expérimentation Pratique',
                      inst: 'Projets Personnels & Git',
                      status: 'CONSOLIDÉ',
                      icon: <GitBranch size={16} />,
                    },
                    {
                      year: '2025',
                      phase: 'PHASE 03',
                      label: 'Ingénierie Fullstack',
                      inst: 'React, Django REST & SQL',
                      status: 'OPÉRATIONNEL',
                      icon: <Server size={16} />,
                    },
                    {
                      year: '2026',
                      phase: 'PHASE 04',
                      label: 'IA Appliquée & Production',
                      inst: 'CENTAMA IA & GALLEGN',
                      status: 'ACTIF · EN EXPANSION',
                      icon: <Cpu size={16} />,
                      active: true,
                    },
                  ].map((node, index, arr) => (
                    <React.Fragment key={node.year}>
                      <div className={`${styles.pipeNode} ${node.active ? styles.activeNode : ''}`}>
                        {/* Background Watermark Number */}
                        <span className={styles.nodeWatermark} aria-hidden="true">
                          0{index + 1}
                        </span>

                        <div className={styles.nodeTopRow}>
                          <div className={styles.nodeIndicator}>
                            {node.active ? (
                              <>
                                <span className={styles.pulseRing} />
                                <span className={styles.activeDot} />
                              </>
                            ) : (
                              <Check size={11} className={styles.checkIcon} />
                            )}
                          </div>
                          <span className={styles.nodePhase}>{node.phase}</span>
                        </div>

                        <div className={styles.nodeYearRow}>
                          <span className={styles.nodeYear}>{node.year}</span>
                          <span className={styles.nodeIconBox}>{node.icon}</span>
                        </div>

                        <h4 className={styles.nodeLabel}>{node.label}</h4>
                        <span className={styles.nodeInst}>{node.inst}</span>

                        <div className={styles.nodeStatusWrap}>
                          <span className={`${styles.nodeStatus} ${node.active ? styles.activeStatus : ''}`}>
                            {node.status}
                          </span>
                        </div>
                      </div>

                      {index < arr.length - 1 && (
                        <div className={styles.flowConnector} aria-hidden="true">
                          <div className={styles.flowLine} />
                          <div className={styles.flowArrowWrap}>
                            <ArrowRight size={13} className={styles.flowArrow} />
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Subtitle / Continuous Loop Manifesto */}
                <div className={styles.cycleFooter}>
                  <div className={styles.cycleFooterLine} />
                  <span className={styles.cycleFooterText}>
                    CYCLE CONTINU : CONCEVOIR → EXPÉRIMENTER → DÉPLOYER → ÉTENDRE
                  </span>
                  <div className={styles.cycleFooterLine} />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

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
                  {/* Giant Background Watermark Number */}
                  <span className={styles.cardWatermark} aria-hidden="true">
                    0{idx + 1}
                  </span>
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
