import clsx from 'clsx';

import styles from './PageHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PageHeaderProps = ComponentPropsWithRef<'header'>;

export const PageHeader = ({
  className,
  children,
  ...rest
}: PageHeaderProps) => {
  const classNames = clsx(styles['page-header'], className);

  return (
    <header className={classNames} {...rest}>
      {children}
    </header>
  );
};
