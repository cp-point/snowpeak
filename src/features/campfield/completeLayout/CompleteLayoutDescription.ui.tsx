import clsx from 'clsx';

import styles from './CompleteLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type CompleteLayoutDescriptionProps = ComponentPropsWithRef<'p'>;

export const CompleteLayoutDescription = ({
  children,
  className,
}: CompleteLayoutDescriptionProps) => {
  const classNames = clsx(styles['complete-layout-description'], className);

  return <p className={classNames}>{children}</p>;
};
