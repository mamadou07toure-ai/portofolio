import React, { useState } from 'react';
import { ArrowRight, FileText, MapPin, GraduationCap, Award, Briefcase, Cpu } from 'lucide-react';
import { WhatsappIcon } from '@/components/ui/Icons';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { technologies } from '@/data/expertise';
import { Button } from '@/components/ui/Button/Button';
import { CVModal } from '@/components/ui/CVModal/CVModal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './Introduction.module.scss';

export const Introduction: React.FC = () => {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <section className={styles.introSection} id="a-propos">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column: Vision & Key Metrics */}
          <div className={styles.leftCol}>
            <ScrollReveal direction="down">
              <div className={styles.eyebrow}>
                <span className={styles.monoNumber}>02</span>
                <span className={styles.monoTag}>À PROPOS</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <h2 className={styles.headline}>
                Résoudre des problèmes réels par le code.
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
              <p className={styles.bioText}>
                Étudiant en fin de cycle à l'UGANC, spécialisé en fullstack et IA. Axé sur la robustesse, la simplicité et le déploiement en production.
              </p>
            </ScrollReveal>

            {/* 3 Direct Impact Metrics */}
            <ScrollReveal direction="up" delay={0.25}>
              <div className={styles.statsRow}>
                <div className={styles.statItem}>
                  <span className={styles.statVal}>{String(projects.length).padStart(2, '0')}</span>
                  <span className={styles.statLabel}>Projets</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.statItem}>
                  <span className={styles.statVal}>{String(technologies.length).padStart(2, '0')}</span>
                  <span className={styles.statLabel}>Technologies</span>
                </div>
                <div className={styles.statDivider} />
                <div className={styles.statItem}>
                  <span className={styles.statVal}>01</span>
                  <span className={styles.statLabel}>Distinction</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: "En bref" Executive Card */}
          <div className={styles.rightCol}>
            <ScrollReveal direction="left" delay={0.2} className={styles.summaryReveal}>
              <div className={styles.summaryCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardTag}>En bref</span>
                  <span className={styles.profileTag}>Mamadou Touré</span>
                </div>

                <dl className={styles.metaList}>
                  <div className={styles.metaRow}>
                    <dt className={styles.metaDt}>
                      <MapPin size={14} className={styles.metaIcon} />
                      <span>Basé à</span>
                    </dt>
                    <dd className={styles.metaDd}>Conakry, Guinée</dd>
                  </div>

                  <div className={styles.metaRow}>
                    <dt className={styles.metaDt}>
                      <GraduationCap size={14} className={styles.metaIcon} />
                      <span>Formation</span>
                    </dt>
                    <dd className={styles.metaDd}>Licence Dév. Logiciel · UGANC (2023–2026)</dd>
                  </div>

                  <div className={styles.metaRow}>
                    <dt className={styles.metaDt}>
                      <Cpu size={14} className={styles.metaIcon} />
                      <span>Spécialité</span>
                    </dt>
                    <dd className={styles.metaDd}>Fullstack, Backend Django &amp; IA appliquée</dd>
                  </div>

                  <div className={styles.metaRow}>
                    <dt className={styles.metaDt}>
                      <Award size={14} className={styles.metaIcon} />
                      <span>Distinction</span>
                    </dt>
                    <dd className={styles.metaDd}>3e Prix Orange Summer Challenge 2026</dd>
                  </div>
                </dl>

                {/* Card Quick Actions */}
                <div className={styles.cardActions}>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setIsCVOpen(true)}
                    icon={<FileText size={15} />}
                  >
                    Consulter mon CV
                  </Button>
                  <a
                    href="https://wa.me/224621511877"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsappIconBtn}
                    title="Discuter sur WhatsApp"
                    aria-label="Discuter sur WhatsApp"
                  >
                    <WhatsappIcon size={18} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </section>
  );
};
