import clsx from 'clsx';

import styles from './StickyArea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type StickyAreaProps = ComponentPropsWithRef<'div'>;

export const StickyArea = ({
  children,
  className,
  ...props
}: StickyAreaProps) => {
  const classNames = clsx(styles['sticky-area'], className);

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};
