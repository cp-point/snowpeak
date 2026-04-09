import clsx from 'clsx';

import styles from './StickyArea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type StickyAreaContentProps = ComponentPropsWithRef<'div'>;

export const StickyAreaContent = ({
  children,
  className,
  ...props
}: StickyAreaContentProps) => {
  const classNames = clsx(styles['sticky-area-content'], className);

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
};
