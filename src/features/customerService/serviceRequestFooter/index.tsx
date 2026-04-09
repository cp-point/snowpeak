import clsx from 'clsx';

import styles from './ServiceRequestFooter.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const ServiceRequestFooter = ({
  children,
  className,
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles.container, className);

  return <div className={classNames}>{children}</div>;
};
