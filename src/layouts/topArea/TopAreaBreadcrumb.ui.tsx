import clsx from 'clsx';
import Link from 'next/link';

import { Arrow } from '@/components/icons';

import styles from './TopArea.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface TopAreaBreadcrumbProps extends ComponentPropsWithRef<'ul'> {
  data: {
    id: string;
    label: ReactNode;
    href: Route;
  }[];
  maxWidth?: string;
}

export const TopAreaBreadcrumb = ({
  maxWidth,
  style,
  className,
  data,
  ...rest
}: TopAreaBreadcrumbProps) => {
  const classNames = clsx(styles.breadcrumb, className);

  return (
    <ul className={classNames} style={{ maxWidth, ...style }} {...rest}>
      {data.map((path, index) => {
        return (
          <li key={path.id}>
            {index !== 0 && (
              <Arrow direction="right" className={styles.arrow} />
            )}
            {path.href ? (
              <Link href={path.href}>{path.label}</Link>
            ) : (
              <span>{path.label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
};
