import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutSubTitleProps = ComponentPropsWithRef<'div'>;

export const VerifyLayoutSubTitle = ({
  children,
  className,
}: VerifyLayoutSubTitleProps) => {
  const classNames = clsx(styles['sub-title'], className);

  return <div className={classNames}>{children}</div>;
};
