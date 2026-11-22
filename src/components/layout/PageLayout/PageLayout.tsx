import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';
import { CustomCursor } from '@/components/animations/CustomCursor/CustomCursor';
import styles from './PageLayout.module.scss';

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.wrapper}>
      <CustomCursor />
      <Header />
      <main className={styles.mainContent}>{children}</main>
      <Footer />
    </div>
  );
};
