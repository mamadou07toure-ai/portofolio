import React, { useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Search,
  Layout,
  Sparkles,
  BugPlay,
  Rocket,
  ArrowRight,
  ChevronRight,
  Check,
} from 'lucide-react';
import { methodologyIntro, methodologySteps } from '@/data/methodology';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Workflow.module.scss';

interface WorkflowProps {
  sectionNumber?: string;
}

export const Workflow: React.FC<WorkflowProps> = ({ sectionNumber }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const stepIcons = [
    <Search size={18} key="0" />,
    <Layout size={18} key="1" />,
    <Sparkles size={18} key="2" />,
    <BugPlay size={18} key="3" />,
    <Rocket size={18} key="4" />,
  ];

  const currentStep = methodologySteps[activeStepIndex];

  return (
    <section className={styles.section} id="methodologie">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <ScrollReveal direction="down">
            <div className={styles.eyebrow}>
              {sectionNumber ? (
                <span className={styles.sectionNumber}>{sectionNumber}</span>
              ) : (
                <span className={styles.redIndicator} />
              )}
              <span className={styles.monoTag}>{methodologyIntro.eyebrow}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h2 className={styles.title}>{methodologyIntro.title}</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>{methodologyIntro.subtitle}</p>
          </ScrollReveal>
        </div>

        {/* Real Photograph Feature: The Human in Control of AI */}
        <div className={styles.photoShowcase}>
          <ScrollReveal direction="up" delay={0.15}>
            <div className={styles.singleFeatureCard}>
              <div className={styles.featureImageWrap}>
                <img
                  src="/assets/methodology/human-ai-heart.jpg"
                  alt="Alliance entre la main humaine et la main robotique formant un cœur"
                  className={styles.realPhoto}
                  loading="lazy"
                  width="1000"
                  height="700"
                />
                <div className={styles.photoOverlay} />
                <span className={styles.imageBadge}>SYNERGIE HUMAIN &amp; IA</span>
              </div>

              <div className={styles.featureContent}>
                <div className={styles.captionBadgeRow}>
                  <span className={styles.captionBadge}>PHILOSOPHIE TECHNIQUE</span>
                </div>

                <h3 className={styles.featureTitle}>
                  L'humain conçoit. L'IA accélère.
                </h3>

                <p className={styles.featureLead}>
                  L'architecture, l'analyse et la décision restent 100% humaines. L'IA intervient pour automatiser le répétitif et accélérer la mise en production.
                </p>

                <div className={styles.featurePillars}>
                  <div className={styles.pillarItem}>
                    <ShieldCheck size={15} className={styles.pillarIcon} />
                    <span>Zéro code aveugle</span>
                  </div>
                  <div className={styles.pillarItem}>
                    <Cpu size={15} className={styles.pillarIcon} />
                    <span>Vitesse démultipliée</span>
                  </div>
                  <div className={styles.pillarItem}>
                    <CheckCircle2 size={15} className={styles.pillarIcon} />
                    <span>Contrôle ligne par ligne</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Dynamic & Interactive 5-Step Pipeline */}
        <div className={styles.dynamicPipeline}>
          <ScrollReveal direction="up" delay={0.2}>
            {/* Interactive Step Navigation Bar */}
            <div className={styles.pipelineNav} role="tablist" aria-label="Étapes de la méthodologie">
              {methodologySteps.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                const isPassed = idx < activeStepIndex;

                return (
                  <button
                    key={step.number}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`step-panel-${idx}`}
                    id={`step-tab-${idx}`}
                    className={`${styles.navItem} ${isActive ? styles.navItemActive : ''} ${
                      isPassed ? styles.navItemPassed : ''
                    }`}
                    onClick={() => setActiveStepIndex(idx)}
                  >
                    <div className={styles.navProgressLine} />
                    <div className={styles.navNode}>
                      <span className={styles.navIcon}>
                        {isPassed ? <Check size={14} /> : stepIcons[idx]}
                      </span>
                    </div>
                    <div className={styles.navLabelWrap}>
                      <span className={styles.navStepNum}>PHASE {step.number}</span>
                      <span className={styles.navStepTitle}>{step.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Dynamic Details Panel */}
            <div
              className={styles.stepDisplayPanel}
              role="tabpanel"
              id={`step-panel-${activeStepIndex}`}
              aria-labelledby={`step-tab-${activeStepIndex}`}
            >
              <div className={styles.panelHeader}>
                <div className={styles.panelBadgeGroup}>
                  <span className={styles.panelPhaseBadge}>ÉTAPE {currentStep.number} / 05</span>
                  <span className={styles.panelSubBadge}>{currentStep.badge}</span>
                </div>

                <div className={styles.stepControls}>
                  <button
                    className={styles.stepControlBtn}
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    aria-label="Étape précédente"
                  >
                    Précédent
                  </button>
                  <button
                    className={`${styles.stepControlBtn} ${styles.stepControlBtnNext}`}
                    disabled={activeStepIndex === methodologySteps.length - 1}
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        Math.min(methodologySteps.length - 1, prev + 1)
                      )
                    }
                    aria-label="Étape suivante"
                  >
                    <span>Suivant</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              <div className={styles.panelBodyGrid}>
                {/* Left Side: Step Narrative */}
                <div className={styles.panelNarrative}>
                  <h3 className={styles.activeStepTitle}>{currentStep.title}</h3>
                  <p className={styles.activeStepTagline}>{currentStep.tagline}</p>
                  <p className={styles.activeStepDesc}>{currentStep.description}</p>

                  <div className={styles.activePrinciplesWrap}>
                    <span className={styles.activeSectionLabel}>PRINCIPES CARDINAUX :</span>
                    <div className={styles.activePrinciplesList}>
                      {currentStep.principles.map((p, i) => (
                        <span key={i} className={styles.activePrinciplePill}>
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Technical Deliverables */}
                <div className={styles.panelDeliverables}>
                  <div className={styles.deliverablesCard}>
                    <span className={styles.deliverablesLabel}>
                      LIVRABLES TECHNIQUES CLÉS :
                    </span>
                    <ul className={styles.activeDeliverableList}>
                      {currentStep.deliverables.map((item, i) => (
                        <li key={i} className={styles.activeDeliverableItem}>
                          <div className={styles.checkIconWrap}>
                            <CheckCircle2 size={15} />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Engineer Manifesto Quote Banner */}
        <ScrollReveal direction="up" delay={0.3}>
          <div className={styles.manifestoCard}>
            <span className={styles.manifestoBadge}>CONVICTION FONDATRICE</span>
            <blockquote className={styles.manifestoQuote}>
              « {methodologyIntro.manifesto.quote} »
            </blockquote>
            <div className={styles.manifestoMeta}>
              <span className={styles.authorName}>— {methodologyIntro.manifesto.author}</span>
              <span>·</span>
              <span className={styles.authorRole}>{methodologyIntro.manifesto.role}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
