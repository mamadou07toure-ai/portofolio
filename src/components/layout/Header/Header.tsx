import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { CVModal } from '@/components/ui/CVModal/CVModal';
import { Menu } from '../Menu/Menu';
import styles from './Header.module.scss';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCVOpen, setIsCVOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close full-screen menu whenever route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${
          isMenuOpen ? styles.menuOpen : ''
        }`}
      >
        <div className={styles.inner}>
          {/* Monogram / Logo M.TOURE */}
          <Link to="/" className={styles.logoLink} aria-label="M.TOURE - Accueil">
            <span className={styles.monogram}>
              <span className={styles.mLetter}>M</span>
              <span className={styles.dot}>.</span>
              <span className={styles.name}>TOURE</span>
            </span>
          </Link>

          {/* Desktop Discrete Navigation Links */}
          <nav className={styles.desktopNav} aria-label="Navigation principale">
            <ul className={styles.navList}>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.id} className={styles.navItem}>
                    <Link
                      to={item.path}
                      className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                    >
                      {item.label}
                      {isActive && <span className={styles.activeDot} />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Side: CV CTA & Menu Toggle Trigger */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cvBtn}
              onClick={() => setIsCVOpen(true)}
              aria-label="Voir mon Curriculum Vitæ"
            >
              Voir mon CV
            </button>

            <button
              type="button"
              className={styles.menuTrigger}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <span className={styles.menuText}>
                {isMenuOpen ? 'FERMER' : 'MENU'}
              </span>
              <span className={styles.menuIcon}>
                {isMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Overlay Menu */}
      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenCV={() => {
          setIsMenuOpen(false);
          setIsCVOpen(true);
        }}
      />

      {/* CV Modal */}
      <CVModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </>
  );
};
