import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import styles from './MobilePdfViewer.module.scss';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface MobilePdfViewerProps {
  file: string;
}

const MIN_ZOOM = 0.8;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.2;

export default function MobilePdfViewer({ file }: MobilePdfViewerProps) {
  const [pageCount, setPageCount] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [availableWidth, setAvailableWidth] = useState(0);
  const pageViewportRef = useRef<HTMLDivElement>(null);

  const handleDocumentLoad = useCallback(({ numPages }: { numPages: number }) => {
    setPageCount(numPages);
    setPageNumber(1);
  }, []);

  useEffect(() => {
    const viewport = pageViewportRef.current;

    if (!viewport) {
      return;
    }

    const updateWidth = () => {
      setAvailableWidth(Math.max(0, viewport.clientWidth - 24));
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(viewport);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (pageViewportRef.current) {
      pageViewportRef.current.scrollTop = 0;
    }
  }, [pageNumber]);

  const zoomOut = () => {
    setZoom((current) =>
      Math.max(MIN_ZOOM, Number((current - ZOOM_STEP).toFixed(2))),
    );
  };

  const zoomIn = () => {
    setZoom((current) =>
      Math.min(MAX_ZOOM, Number((current + ZOOM_STEP).toFixed(2))),
    );
  };

  const pageWidth = availableWidth
    ? Math.max(180, Math.floor(availableWidth * zoom))
    : undefined;

  return (
    <section className={styles.viewer} aria-label="Lecteur PDF">
      <div className={styles.toolbar} role="toolbar" aria-label="Commandes du PDF">
        <div className={styles.controlGroup}>
          <button
            type="button"
            className={styles.controlButton}
            onClick={() => setPageNumber((current) => Math.max(1, current - 1))}
            disabled={pageNumber <= 1}
            aria-label="Page précédente"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className={styles.readout} aria-live="polite">
            <span>{pageCount ? pageNumber : '–'}</span>
            <span aria-hidden="true"> / </span>
            <span>{pageCount || '–'}</span>
          </span>
          <button
            type="button"
            className={styles.controlButton}
            onClick={() =>
              setPageNumber((current) => Math.min(pageCount, current + 1))
            }
            disabled={!pageCount || pageNumber >= pageCount}
            aria-label="Page suivante"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.controlGroup}>
          <button
            type="button"
            className={styles.controlButton}
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Réduire le zoom"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className={styles.readout} aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className={styles.controlButton}
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Agrandir le zoom"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.pageViewport} ref={pageViewportRef}>
        <Document
          className={styles.document}
          file={file}
          onLoadSuccess={handleDocumentLoad}
          loading={
            <div className={styles.documentState} role="status">
              Chargement du CV…
            </div>
          }
          error={
            <div className={styles.documentState + ' ' + styles.error} role="alert">
              Le PDF n’a pas pu être affiché ici. Utilise « Ouvrir » ou
              « Télécharger » en haut de la fenêtre.
            </div>
          }
          noData={
            <div className={styles.documentState + ' ' + styles.error} role="alert">
              Aucun document PDF n’a été fourni.
            </div>
          }
        >
          {pageWidth && pageCount > 0 && (
            <Page
              className={styles.page}
              pageNumber={pageNumber}
              width={pageWidth}
              renderTextLayer
              renderAnnotationLayer
              loading={
                <div className={styles.documentState} role="status">
                  Préparation de la page…
                </div>
              }
              error={
                <div className={styles.documentState + ' ' + styles.error} role="alert">
                  Cette page n’a pas pu être affichée.
                </div>
              }
            />
          )}
        </Document>
      </div>
    </section>
  );
}