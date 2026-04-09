import clsx from 'clsx';

import styles from './ServiceRequestHeader.module.scss';

import type { ReactNode } from 'react';

export const ServiceRequestHeader = ({
  children,
  className,
  ...rest
}: {
  children: ReactNode;
  className?: string;
}) => {
  const classNames = clsx(styles.container, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
