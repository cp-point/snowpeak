import clsx from 'clsx';

import styles from './PartnershipLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const PartnershipLayoutTitle = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'h2'>) => {
  const classNames = clsx(styles.title, className);

  return (
    <h2 className={classNames} {...rest}>
      {children}
    </h2>
  );
};
