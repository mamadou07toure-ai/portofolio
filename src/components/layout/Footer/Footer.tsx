import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { navItems } from '@/data/navigation';
import { personalInfo } from '@/data/personal';
import styles from './Footer.module.scss';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Top Editorial Row */}
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <div className={styles.signatureWrap}>
              <span className={styles.monogram}>M.TOURE</span>
              <span className={styles.fullName}>{personalInfo.fullName}</span>
            </div>
            <p className={styles.position}>{personalInfo.position}</p>
            <p className={styles.slogan}>« {personalInfo.slogan} »</p>
          </div>

          <div className={styles.navBlock}>
            <span className={styles.colTitle}>Navigation</span>
            <ul className={styles.navLinks}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link to={item.path} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.socialBlock}>
            <span className={styles.colTitle}>Connexions</span>
            <ul className={styles.socialList}>
              <li>
                <a
                  href="https://github.com/mamadou07toure07-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialItem}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <span className={styles.socialItemPlaceholder}>
                  <MessageCircle size={16} />
                  <span>WhatsApp (Bientôt disponible)</span>
                </span>
              </li>
              <li>
                <span className={styles.socialItemPlaceholder}>
                  <LinkedinIcon size={16} />
                  <span>LinkedIn (Bientôt disponible)</span>
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.actionBlock}>
            <button
              onClick={scrollToTop}
              className={styles.scrollTopBtn}
              aria-label="Retour en haut de page"
            >
              <ArrowUp size={18} />
              <span>Haut de page</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            © {currentYear} {personalInfo.fullName}. Tous droits réservés.
          </p>
          <p className={styles.editionTag}>
            THE CREATIVE ARCHITECT // RED EDITION
          </p>
        </div>
      </div>
    </footer>
  );
};
