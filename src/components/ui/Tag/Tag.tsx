import React from 'react';
import styles from './Tag.module.scss';

interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'red' | 'outline' | 'pill';
  size?: 'sm' | 'md';
  className?: string;
}

export const Tag: React.FC<TagProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) => {
  return (
    <span className={`${styles.tag} ${styles[variant]} ${styles[size]} ${className}`}>
      {children}
    </span>
  );
};
