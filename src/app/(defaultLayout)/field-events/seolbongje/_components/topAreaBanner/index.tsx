import clsx from 'clsx';

import styles from './TopArea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TopAreaProps = ComponentPropsWithRef<'div'> & {
  className?: string;
};

export const TopArea = ({ children, className, ...rest }: TopAreaProps) => {
  const classNames = clsx(styles['top-area'], className);

  return (
    <div {...rest} className={classNames}>
      {children}
    </div>
  );
};
