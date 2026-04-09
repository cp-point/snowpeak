import clsx from 'clsx';

import styles from './CampfieldContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CampfieldContentHeaderLeftProps = ComponentPropsWithRef<'div'>;

export const CampfieldContentHeaderLeft = ({
  className,
  children,
  ...rest
}: CampfieldContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
