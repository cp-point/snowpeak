import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutProps = ComponentPropsWithRef<'div'>;

export const VerifyLayout = ({ children, className }: VerifyLayoutProps) => {
  const classNames = clsx(styles['verify-layout'], className);

  return <div className={classNames}>{children}</div>;
};
