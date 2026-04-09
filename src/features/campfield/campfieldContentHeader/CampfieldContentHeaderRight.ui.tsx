import clsx from 'clsx';

import styles from './CampfieldContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CampfieldContentHeaderRightProps = ComponentPropsWithRef<'div'>;

export const CampfieldContentHeaderRight = ({
  className,
  children,
  ...rest
}: CampfieldContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
