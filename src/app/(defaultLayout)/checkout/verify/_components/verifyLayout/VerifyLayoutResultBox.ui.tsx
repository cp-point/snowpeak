import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutResultBoxProps = ComponentPropsWithRef<'div'>;

export const VerifyLayoutResultBox = ({
  children,
  className,
}: VerifyLayoutResultBoxProps) => {
  const classNames = clsx(styles['result-box'], className);

  return <div className={classNames}>{children}</div>;
};
