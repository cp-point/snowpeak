import clsx from 'clsx';

import styles from './CompleteLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type CompleteLayoutBottomProps = ComponentPropsWithRef<'h2'>;

export const CompleteLayoutBottom = ({
  children,
  className,
}: CompleteLayoutBottomProps) => {
  const classNames = clsx(styles['complete-layout-bottom'], className);

  return <h2 className={classNames}>{children}</h2>;
};
