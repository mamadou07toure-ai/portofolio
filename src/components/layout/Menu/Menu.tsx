import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/ui/Icons';
import { navItems } from '@/data/navigation';
import { personalInfo, socialLinks } from '@/data/personal';
import styles from './Menu.module.scss';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCV?: () => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onOpenCV }) => {
  const location = useLocation();

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal plein écran"
        >
          <div className={styles.inner}>
            {/* Left Editorial Info Column */}
            <div className={styles.infoCol}>
              <div className={styles.signatureBox}>
                <span className={styles.monogramBig}>M.TOURE</span>
                <p className={styles.positionText}>{personalInfo.position}</p>
              </div>

              <div className={styles.quoteBox}>
                <span className={styles.quoteTag}>VISION</span>
                <p className={styles.quoteText}>« {personalInfo.slogan} »</p>
              </div>

              <div className={styles.contactBlock}>
                <span className={styles.monoHeading}>CONTACT &amp; LOCALISATION</span>
                <p className={styles.statusText}>
                  Conakry, Guinée
                </p>
                <div className={styles.socialRow}>
                  {socialLinks.map((s) =>
                    s.placeholder ? (
                      <span key={s.platform} className={styles.socialPlaceholder}>
                        <LinkedinIcon size={16} />
                        <span>{s.platform} (Bientôt)</span>
                      </span>
                    ) : (
                      <a
                        key={s.platform}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                      >
                        {s.platform === 'GitHub' ? (
                          <GithubIcon size={16} />
                        ) : s.platform === 'WhatsApp' ? (
                          <WhatsappIcon size={16} />
                        ) : (
                          <ExternalLink size={16} />
                        )}
                        <span>{s.platform}</span>
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Right Giant Editorial Links Column */}
            <nav className={styles.navCol}>
              <ul className={styles.menuList}>
                {navItems.map((item, index) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.li
                      key={item.id}
                      className={styles.menuItem}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.1 + index * 0.05,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        to={item.path}
                        className={`${styles.menuLink} ${isActive ? styles.active : ''}`}
                        onClick={onClose}
                      >
                        <span className={styles.linkNumber}>0{index + 1}</span>
                        <span className={styles.linkLabel}>{item.label}</span>
                        <ArrowRight size={28} className={styles.linkArrow} />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              {onOpenCV && (
                <div className={styles.menuFooterActions}>
                  <button
                    type="button"
                    className={styles.cvActionBtn}
                    onClick={onOpenCV}
                  >
                    <FileText size={16} />
                    <span>Voir mon CV</span>
                  </button>
                </div>
              )}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
