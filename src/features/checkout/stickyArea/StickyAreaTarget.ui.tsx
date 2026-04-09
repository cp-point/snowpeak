import clsx from 'clsx';

import styles from './StickyArea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type StickyAreaTargetProps = ComponentPropsWithRef<'div'>;

export const StickyAreaTarget = ({
  children,
  className,
  ...props
}: StickyAreaTargetProps) => {
  const classNames = clsx(styles['sticky-area-target'], className);

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};
