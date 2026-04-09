import clsx from 'clsx';

import styles from './VerifyLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type VerifyLayoutDescriptionProps = ComponentPropsWithRef<'div'>;

export const VerifyLayoutDescription = ({
  children,
  className,
}: VerifyLayoutDescriptionProps) => {
  const classNames = clsx(styles.description, className);

  return <div className={classNames}>{children}</div>;
};
