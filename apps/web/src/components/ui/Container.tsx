import type { HTMLAttributes } from 'react';
import styles from './Container.module.css';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  narrow?: boolean;
}

export function Container({ narrow = false, className = '', ...props }: ContainerProps) {
  return (
    <div className={[styles.container, narrow ? styles.narrow : '', className].filter(Boolean).join(' ')} {...props} />
  );
}
