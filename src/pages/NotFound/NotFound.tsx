import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button/Button';
import styles from './NotFound.module.scss';

export const NotFound: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <span className={styles.watermark} aria-hidden="true">
            404
          </span>
          <span className={styles.monoTag}>ERREUR 404</span>
          <h1 className={styles.title}>Page introuvable</h1>
          <p className={styles.subtitle}>
            La page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
          <div className={styles.actions}>
            <Button to="/" variant="primary" size="md" icon={<Home size={16} />}>
              Retour à l&apos;accueil
            </Button>
            <Button to="/projets" variant="secondary" size="md" icon={<ArrowLeft size={16} />}>
              Voir les projets
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
