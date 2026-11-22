import React, { useEffect } from 'react';
import {
  Download,
  Printer,
  X,
  Mail,
  MapPin,
  ExternalLink,
  Award,
  BookOpen,
  Briefcase,
  Cpu,
  Layers,
} from 'lucide-react';
import { personalInfo, homeTexts } from '@/data/personal';
import { projects } from '@/data/projects';
import { GithubIcon } from '@/components/ui/Icons';
import styles from './CVModal.module.scss';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  // Lock body scroll while modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      {/* Top Floating Control Bar */}
      <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.titleArea}>
          <span className={styles.badgeMonogram}>M.TOURE</span>
          <span className={styles.barTitle} id="cv-modal-title">
            CURRICULUM VITÆ OFFICIEL // 2026
          </span>
        </div>

        <div className={styles.actionsArea}>
          <button
            type="button"
            className={styles.printBtn}
            onClick={handlePrint}
            title="Imprimer ou enregistrer au format PDF via votre navigateur"
          >
            <Printer size={15} />
            <span>Imprimer</span>
          </button>

          <a
            href="/assets/cv/mamadou-toure-cv.pdf"
            download="CV-Mamadou-Toure.pdf"
            className={styles.downloadBtn}
            title="Télécharger une copie PDF du CV"
          >
            <Download size={15} />
            <span>Télécharger PDF</span>
          </a>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fermer le CV"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Luxury Editorial Paper Document */}
      <article
        className={styles.paperSheet}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Document Header */}
        <header className={styles.cvHeader}>
          <div className={styles.cvHeaderLeft}>
            <h1 className={styles.cvName}>{personalInfo.fullName}</h1>
            <p className={styles.cvTitle}>
              Développeur Logiciel · Intelligence Artificielle · Entrepreneuriat Technologique
            </p>

            <div className={styles.cvContactList}>
              <span className={styles.cvContactItem}>
                <MapPin size={13} color="#D7192D" />
                <span>{personalInfo.location}</span>
              </span>

              <span className={styles.cvContactItem}>
                <GithubIcon size={13} />
                <span>github.com/mamadou07toure07-ai</span>
              </span>

              <span className={styles.cvContactItem}>
                <Mail size={13} color="#D7192D" />
                <span>contact@mamadou-toure.dev</span>
              </span>
            </div>
          </div>

          <div className={styles.cvPhotoWrap}>
            <img
              src="/assets/profile/portrait.jpg"
              alt="Portrait professionnel de Mamadou Touré"
              className={styles.cvPhoto}
              width="100"
              height="100"
            />
          </div>
        </header>

        {/* 2-Column Content Layout */}
        <div className={styles.cvGrid}>
          {/* Main Left Column: Experiences & Major Projects */}
          <div className={styles.colMain}>
            {/* Section: Profil Professionnel */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Profil &amp; Vision</span>
              </div>
              <p className={styles.profileText}>
                {personalInfo.bio}
              </p>
            </section>

            {/* Section: Réalisations & Projets Majeurs */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Réalisations &amp; Projets Déployés</span>
              </div>

              {projects.slice(0, 5).map((p) => (
                <div key={p.id} className={styles.projectItem}>
                  <div className={styles.itemHeader}>
                    <h3 className={styles.itemTitle}>{p.name}</h3>
                    <span className={styles.itemPeriod}>{p.year}</span>
                  </div>
                  <div className={styles.itemRole}>
                    {p.category} · Développeur &amp; Concepteur
                  </div>
                  <p className={styles.itemDesc}>{p.shortDescription}</p>
                  <div className={styles.itemTechPillList}>
                    {p.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className={styles.itemTechPill}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Right Column: Formation, Compétences & Distinctions */}
          <div className={styles.colSide}>
            {/* Section: Formation Supérieure */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Formation</span>
              </div>

              <div className={styles.projectItem}>
                <div className={styles.itemHeader}>
                  <h3 className={styles.itemTitle}>Licence en Informatique</h3>
                  <span className={styles.itemPeriod}>2023 – 2026</span>
                </div>
                <div className={styles.itemRole}>
                  Université Gamal Abdel Nasser de Conakry (UGANC)
                </div>
                <p className={styles.itemDesc}>
                  Spécialisation Développement Logiciel. Cycle académique de Licence 3 achevé avec succès.
                </p>
              </div>
            </section>

            {/* Section: Distinctions Officielles */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Distinctions</span>
              </div>

              <div className={styles.distinctionBox}>
                <h4 className={styles.distinctionTitle}>3ᵉ Prix — Orange Summer Challenge 2026</h4>
                <p className={styles.distinctionSub}>
                  Orange Digital Center Guinée · Projet CENTAMA IA · Équipe TeamGuiTech
                </p>
              </div>
            </section>

            {/* Section: Compétences Techniques */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Stack Technique</span>
              </div>

              <div className={styles.skillGroup}>
                <div className={styles.skillGroupTitle}>Frontend &amp; Mobile</div>
                <div className={styles.skillPills}>
                  {['React', 'React Native', 'JavaScript (ES6+)', 'TypeScript', 'SCSS'].map((s) => (
                    <span key={s} className={styles.skillBadge}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.skillGroup}>
                <div className={styles.skillGroupTitle}>Backend &amp; API</div>
                <div className={styles.skillPills}>
                  {['Python', 'Django REST', 'PHP', 'Laravel', 'Java', 'Kotlin'].map((s) => (
                    <span key={s} className={styles.skillBadge}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.skillGroup}>
                <div className={styles.skillGroupTitle}>Données &amp; IA</div>
                <div className={styles.skillPills}>
                  {['PostgreSQL', 'MySQL', 'Machine Learning', 'ONNX Runtime'].map((s) => (
                    <span key={s} className={styles.skillBadge}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.skillGroup}>
                <div className={styles.skillGroupTitle}>DevOps &amp; Cloud</div>
                <div className={styles.skillPills}>
                  {['Docker', 'Nginx', 'DigitalOcean', 'Git', 'GitHub'].map((s) => (
                    <span key={s} className={styles.skillBadge}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Section: Langues */}
            <section className={styles.sectionBlock}>
              <div className={styles.sectionHeading}>
                <span className={styles.headingRedBar} />
                <span>Langues &amp; Disponibilité</span>
              </div>
              <p className={styles.itemDesc}>
                <strong>Français :</strong> Courant / Langue de travail<br />
                <strong>Anglais :</strong> Technique / Documentation<br />
                <strong>Statut :</strong> {personalInfo.availability}
              </p>
            </section>
          </div>
        </div>

        {/* Document Footer */}
        <footer className={styles.cvPaperFooter}>
          <span className={styles.verifiedStamp}>
            ✓ DOCUMENT OFFICIEL VÉRIFIÉ · M.TOURE · RÉPUBLIQUE DE GUINÉE
          </span>
          <span>Mis à jour en 2026 · Format conforme international</span>
        </footer>
      </article>
    </div>
  );
};

export default CVModal;
