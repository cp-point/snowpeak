import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutTitleProps = ComponentPropsWithRef<'h2'>;

export const VerifyLayoutTitle = ({
  children,
  className,
}: VerifyLayoutTitleProps) => {
  const classNames = clsx(styles.title, className);

  return <h2 className={classNames}>{children}</h2>;
};
