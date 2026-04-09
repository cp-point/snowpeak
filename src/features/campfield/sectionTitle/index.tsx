import clsx from 'clsx';

import styles from './SectionTitle.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type SectionTitleProps = ComponentPropsWithRef<'h4'>;

export const SectionTitle = ({
  children,
  className,
  ...props
}: SectionTitleProps) => {
  const classNames = clsx(styles['section-title'], className);

  return (
    <h4 className={classNames} {...props}>
      {children}
    </h4>
  );
};
