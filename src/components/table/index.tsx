import clsx from 'clsx';

import styles from './Table.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface TableProps extends ComponentPropsWithRef<'div'> {
  variant?: 'default' | 'background';
  size?: 'small' | 'medium' | 'large';
  layout?: 'auto' | 'fixed';
}

export const Table = ({
  variant = 'default',
  size = 'medium',
  layout = 'auto',
  className,
  children,
  ...rest
}: TableProps) => {
  const classNames = clsx(styles.table, className, {
    [styles[variant]]: variant === 'background',
    [styles[size]]: size !== 'medium',
    [styles[layout]]: layout !== 'auto',
  });

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
