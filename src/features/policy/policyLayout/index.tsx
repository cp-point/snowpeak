import clsx from 'clsx';

import styles from './PolicyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PolicyLayoutProps = ComponentPropsWithRef<'div'>;

export const PolicyLayout = ({
  children,
  className,
  ...rest
}: PolicyLayoutProps) => {
  const classNames = clsx(styles.container, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
