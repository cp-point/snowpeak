import clsx from 'clsx';

import styles from './CampfieldContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CampfieldContentHeaderProps = ComponentPropsWithRef<'div'>;

export const CampfieldContentHeader = ({
  className,
  children,
  ...rest
}: CampfieldContentHeaderProps) => {
  const classNames = clsx(styles['campfield-content-header'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
