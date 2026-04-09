import clsx from 'clsx';

import styles from './ContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ContentHeaderProps = ComponentPropsWithRef<'div'>;

export const ContentHeader = ({
  className,
  children,
  ...rest
}: ContentHeaderProps) => {
  const classNames = clsx(styles['content-header'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
