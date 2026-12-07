import React, { useEffect } from 'react';
import { Download, Printer, X, ExternalLink } from 'lucide-react';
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
            CURRICULUM VITÆ OFFICIEL · 2026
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
            target="_blank"
            rel="noopener noreferrer"
            className={styles.openPdfBtn}
            title="Ouvrir le PDF dans un nouvel onglet (recommandé sur mobile)"
          >
            <ExternalLink size={15} />
            <span>Ouvrir</span>
          </a>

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

      {/* Direct Native PDF Document Viewer — Exactly as uploaded */}
      <div className={styles.pdfContainer} onClick={(e) => e.stopPropagation()}>
        <iframe
          src="/assets/cv/mamadou-toure-cv.pdf#toolbar=1&navpanes=0&view=FitH"
          title="Curriculum Vitæ de Mamadou Touré"
          className={styles.pdfFrame}
        />
      </div>
    </div>
  );
};

export default CVModal;
