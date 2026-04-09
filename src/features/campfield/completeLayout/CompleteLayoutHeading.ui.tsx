import clsx from 'clsx';

import styles from './CompleteLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type CompleteLayoutHeadingProps = ComponentPropsWithRef<'h2'>;

export const CompleteLayoutHeading = ({
  children,
  className,
}: CompleteLayoutHeadingProps) => {
  const classNames = clsx(styles['complete-layout-heading'], className);

  return <h2 className={classNames}>{children}</h2>;
};
