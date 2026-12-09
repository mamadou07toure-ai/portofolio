import React, { lazy, Suspense, useEffect, useSyncExternalStore } from 'react';
import { Download, Printer, X, ExternalLink } from 'lucide-react';
import styles from './CVModal.module.scss';

const PDF_JS_VIEWER_QUERY =
  '(max-width: 1024px), (any-pointer: coarse) and (max-width: 1440px)';

const MobilePdfViewer = lazy(() => import('./MobilePdfViewer'));

const subscribeToPdfJsViewer = (onChange: () => void) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }

  const mediaQuery = window.matchMedia(PDF_JS_VIEWER_QUERY);

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }

  mediaQuery.addListener(onChange);
  return () => mediaQuery.removeListener(onChange);
};

const getPdfJsViewerSnapshot = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(PDF_JS_VIEWER_QUERY).matches;

interface MobileViewerBoundaryProps {
  children: React.ReactNode;
}

interface MobileViewerBoundaryState {
  hasError: boolean;
}

class MobileViewerBoundary extends React.Component<
  MobileViewerBoundaryProps,
  MobileViewerBoundaryState
> {
  state: MobileViewerBoundaryState = { hasError: false };

  static getDerivedStateFromError(): MobileViewerBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.mobileViewerError} role="alert">
          <p>Le lecteur intégré n’a pas pu démarrer sur cet appareil.</p>
          <div className={styles.mobileViewerErrorActions}>
            <a
              href="/assets/cv/mamadou-toure-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir le PDF
            </a>
            <a
              href="/assets/cv/mamadou-toure-cv.pdf"
              download="CV-Mamadou-Toure.pdf"
            >
              Télécharger le PDF
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const isPdfJsViewer = useSyncExternalStore(
    subscribeToPdfJsViewer,
    getPdfJsViewerSnapshot,
    () => false,
  );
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
            <span className={styles.fullTitle}>CURRICULUM VITAE</span>
            <span className={styles.compactTitle}>CV</span>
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
            title="Ouvrir le PDF dans un nouvel onglet"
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
            <span className={styles.closeText}>Fermer</span>
          </button>
        </div>
      </div>

      {/* PDF.js on compact and touch-first screens; native PDF viewer on desktop. */}
      <div className={styles.pdfContainer} onClick={(e) => e.stopPropagation()}>
        {isPdfJsViewer ? (
          <MobileViewerBoundary>
            <Suspense
              fallback={
                <div className={styles.mobileViewerPending} role="status">
                  Préparation du lecteur PDF…
                </div>
              }
            >
              <MobilePdfViewer file="/assets/cv/mamadou-toure-cv.pdf" />
            </Suspense>
          </MobileViewerBoundary>
        ) : (
          <iframe
            src="/assets/cv/mamadou-toure-cv.pdf#toolbar=1&navpanes=0&view=FitH"
            title="CV de Mamadou Touré"
            className={styles.pdfFrame}
          />
        )}
      </div>
    </div>
  );
};

export default CVModal;
