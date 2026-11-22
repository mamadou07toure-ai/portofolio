import React, { useState } from 'react';
import { FileText, GraduationCap, Compass, ShieldCheck, Cpu, Lightbulb, Rocket, X } from 'lucide-react';
import { personalInfo, aboutTexts } from '@/data/personal';
import { Button } from '@/components/ui/Button/Button';
import { CVModal } from '@/components/ui/CVModal/CVModal';
import { ScrollReveal } from '@/components/animations/ScrollReveal/ScrollReveal';
import styles from './About.module.scss';

export const About: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [isCVOpen, setIsCVOpen] = useState(false);

  const certificates = [
    {
      id: 'cert-1',
      title: 'Attestation de Participation & 3e Prix',
      issuer: 'Orange Summer Challenge 2026 / TeamGuiTech',
      date: '2026',
      description: 'Projet CENTAMA IA — Détection mobile des risques de fraudes téléphoniques.',
    },
    {
      id: 'cert-2',
      title: 'Diplôme de Licence en Développement Logiciel',
      issuer: 'Université Gamal Abdel Nasser de Conakry (UGANC)',
      date: '2023–2026',
      description: 'Formation universitaire complète de 3 ans en génie logiciel et informatique.',
    },
    {
      id: 'cert-3',
      title: 'Certificat Technique Additionnel',
      issuer: 'Organisme certifié (En cours de numérisation)',
      date: '2026',
      description: 'Document officiel en attente d\'intégration définitive.',
    },
  ];

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.heroHeader}>
        <div className={styles.container}>
          <ScrollReveal direction="down">
            <span className={styles.monoTag}>// IDENTITÉ &amp; VISION</span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <h1 className={styles.title}>À propos de Mamadou Touré</h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <p className={styles.subtitle}>
              Développeur logiciel, explorateur en intelligence artificielle et entrepreneur guidé par la volonté de concevoir des solutions numériques utiles et pérennes.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <div className={styles.actionRow}>
              <Button
                variant="primary"
                size="md"
                onClick={() => setIsCVOpen(true)}
                icon={<FileText size={16} />}
              >
                Consulter mon CV
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </header>

      {/* Section 1: Mon Histoire */}
      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <ScrollReveal direction="right" className={styles.storyTextCol}>
              <span className={styles.sectionMono}>01 // FONDEMENT PERSONNEL</span>
              <h2 className={styles.sectionTitle}>{aboutTexts.story.title}</h2>
              <p className={styles.leadParagraph}>{aboutTexts.story.content}</p>
              <p className={styles.bodyParagraph}>
                Mon engagement repose sur la conviction que l'ingénierie logicielle prend toute sa valeur lorsqu'elle est mise au service de défis concrets. Qu'il s'agisse de concevoir des plateformes immobilières comme GALLEGN, d'entraîner des modèles de cybersécurité pour CENTAMA IA ou d'élaborer des outils municipaux, chaque ligne de code répond à une intention claire : apporter une solution pratique, robuste et mesurable.
              </p>
            </ScrollReveal>

            {/* Portrait / Visual Card */}
            <ScrollReveal direction="left" delay={0.2} className={styles.storyVisualCol}>
              <div className={styles.visualCard}>
                <img
                  src="/assets/profile/portrait.jpg"
                  alt="Portrait officiel de Mamadou Touré"
                  className={styles.visualImage}
                  width="600"
                  height="800"
                />
                <div className={styles.visualBadge}>
                  <span className={styles.visualLabel}>M.TOURE</span>
                  <span className={styles.visualStatus}>Guinée · Disponible</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 2: Parcours Académique */}
      <section className={styles.academicSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <span className={styles.sectionMono}>02 // FORMATION SUPÉRIEURE</span>
            <h2 className={styles.sectionTitle}>Parcours Académique</h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1}>
            <div className={styles.academicCard}>
              <div className={styles.academicIconBox}>
                <GraduationCap size={32} />
              </div>
              <div className={styles.academicContent}>
                <div className={styles.academicTop}>
                  <span className={styles.periodTag}>{aboutTexts.education.period}</span>
                  <span className={styles.statusPill}>● {aboutTexts.education.status}</span>
                </div>
                <h3 className={styles.degreeTitle}>{aboutTexts.education.degree}</h3>
                <p className={styles.universityName}>{aboutTexts.education.university}</p>
                <p className={styles.academicDesc}>
                  Formation universitaire rigoureuse axée sur la modélisation logicielle, le développement d'applications, les bases de données relationnelles, la sécurité des systèmes et la programmation orientée objet.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Ma Vision */}
      <section className={styles.visionSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.visionBox}>
              <span className={styles.sectionMono}>03 // CONVICTION &amp; AMBITION</span>
              <h2 className={styles.visionTitle}>« {aboutTexts.vision.content} »</h2>
              <div className={styles.visionMeta}>
                <span className={styles.visionSignature}>— Mamadou Touré</span>
                <span className={styles.visionSlogan}>« {personalInfo.slogan} »</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: Certifications & Reconnaissances */}
      <section className={styles.certSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <div className={styles.certHeader}>
              <div>
                <span className={styles.sectionMono}>04 // ATTESTATIONS &amp; DISTINCTIONS</span>
                <h2 className={styles.sectionTitle}>Certifications &amp; Prix</h2>
              </div>
              <p className={styles.certNotice}>
                Documents vérifiés et distinctions officielles. Cliquez pour afficher le détail.
              </p>
            </div>
          </ScrollReveal>

          <div className={styles.certGrid}>
            {certificates.map((cert, idx) => (
              <ScrollReveal
                key={cert.id}
                direction="up"
                delay={0.1 * (idx + 1)}
                className={styles.certCardWrapper}
              >
                <div
                  className={styles.certCard}
                  onClick={() => setSelectedCert(cert.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedCert(cert.id);
                  }}
                  aria-label={`Voir ${cert.title}`}
                >
                  <div className={styles.certTop}>
                    <ShieldCheck size={22} className={styles.certIcon} />
                    <span className={styles.certYear}>{cert.date}</span>
                  </div>
                  <h3 className={styles.certTitle}>{cert.title}</h3>
                  <p className={styles.certIssuer}>{cert.issuer}</p>
                  <p className={styles.certDesc}>{cert.description}</p>
                  <span className={styles.certAction}>Agrandir le document →</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Centres d'Intérêt Technologiques */}
      <section className={styles.interestsSection}>
        <div className={styles.container}>
          <ScrollReveal direction="up">
            <span className={styles.sectionMono}>05 // VEILLE &amp; HORIZONS</span>
            <h2 className={styles.sectionTitle}>Centres d'intérêt technologiques</h2>
          </ScrollReveal>

          <div className={styles.interestsGrid}>
            <ScrollReveal direction="up" delay={0.1}>
              <div className={styles.interestCard}>
                <div className={styles.interestIllustrationWrap}>
                  <img
                    src="/assets/illustrations/cybersecurity.svg"
                    alt="Illustration Cybersécurité et Détection de Menaces"
                    className={styles.interestIllustration}
                    loading="lazy"
                    width="600"
                    height="360"
                  />
                </div>
                <div className={styles.interestCardBody}>
                  <div className={styles.interestHeader}>
                    <ShieldCheck size={20} className={styles.interestIcon} />
                    <span className={styles.interestTag}>VEILLE ACTIVE</span>
                  </div>
                  <h3 className={styles.interestTitle}>Cybersécurité</h3>
                  <p className={styles.interestDesc}>
                    Protection des données mobiles, détection proactive de fraudes téléphoniques et ingénierie de sécurité applicative.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <div className={styles.interestCard}>
                <div className={styles.interestIllustrationWrap}>
                  <img
                    src="/assets/illustrations/ai-research.svg"
                    alt="Illustration Recherche et Innovation en Intelligence Artificielle"
                    className={styles.interestIllustration}
                    loading="lazy"
                    width="600"
                    height="360"
                  />
                </div>
                <div className={styles.interestCardBody}>
                  <div className={styles.interestHeader}>
                    <Cpu size={20} className={styles.interestIcon} />
                    <span className={styles.interestTag}>ML // ONNX</span>
                  </div>
                  <h3 className={styles.interestTitle}>Recherche &amp; Innovation IA</h3>
                  <p className={styles.interestDesc}>
                    Modèles de Machine Learning embarqués, interopérabilité ONNX sur smartphone et traitement du langage naturel.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <div className={styles.interestCard}>
                <div className={styles.interestIllustrationWrap}>
                  <img
                    src="/assets/illustrations/cloud-tech.svg"
                    alt="Illustration Architectures Distribuées et Cloud Computing"
                    className={styles.interestIllustration}
                    loading="lazy"
                    width="600"
                    height="360"
                  />
                </div>
                <div className={styles.interestCardBody}>
                  <div className={styles.interestHeader}>
                    <Lightbulb size={20} className={styles.interestIcon} />
                    <span className={styles.interestTag}>DOCKER // CLOUD</span>
                  </div>
                  <h3 className={styles.interestTitle}>Nouvelles Technologies</h3>
                  <p className={styles.interestDesc}>
                    Architectures web distribuées, conteneurisation Docker, frameworks modernes et scalabilité des infrastructures cloud.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <div className={styles.interestCard}>
                <div className={styles.interestIllustrationWrap}>
                  <img
                    src="/assets/illustrations/entrepreneurship.svg"
                    alt="Illustration Entrepreneuriat Technologique et Scaling"
                    className={styles.interestIllustration}
                    loading="lazy"
                    width="600"
                    height="360"
                  />
                </div>
                <div className={styles.interestCardBody}>
                  <div className={styles.interestHeader}>
                    <Rocket size={20} className={styles.interestIcon} />
                    <span className={styles.interestTag}>PRODUITS RÉELS</span>
                  </div>
                  <h3 className={styles.interestTitle}>Entrepreneuriat Technologique</h3>
                  <p className={styles.interestDesc}>
                    Lancement de produits numériques déployés répondant aux besoins du marché guinéen et ouest-africain.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Modal for Certificate Enlargement */}
      {selectedCert && (
        <div
          className={styles.modalOverlay}
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.modalClose}
              onClick={() => setSelectedCert(null)}
              aria-label="Fermer"
            >
              <X size={20} />
            </button>
            <div className={styles.modalDoc}>
              <span className={styles.modalTag}>DOCUMENT OFFICIEL // ATTESTATION</span>
              <h3 className={styles.modalTitle}>
                {certificates.find((c) => c.id === selectedCert)?.title}
              </h3>
              <p className={styles.modalIssuer}>
                Émis par : {certificates.find((c) => c.id === selectedCert)?.issuer}
              </p>
              <div className={styles.modalPlaceholder}>
                <ShieldCheck size={48} className={styles.modalIcon} />
                <p>Aperçu du certificat certifié</p>
                <span>Document original scanné disponible sur demande professionnelle</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive CV Document Viewer Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
};

export default About;
