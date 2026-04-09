import clsx from 'clsx';

import styles from './PartnershipLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PartnershipLayoutProps = ComponentPropsWithRef<'div'>;

export const PartnershipLayout = ({
  children,
  className,
  ...rest
}: PartnershipLayoutProps) => {
  const classNames = clsx(styles.container, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
