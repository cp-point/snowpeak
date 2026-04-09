import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutActionBoxProps = ComponentPropsWithRef<'div'>;

export const VerifyLayoutActionBox = ({
  children,
  className,
}: VerifyLayoutActionBoxProps) => {
  const classNames = clsx(styles['action-box'], className);

  return <div className={classNames}>{children}</div>;
};
