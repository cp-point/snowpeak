import clsx from 'clsx';

import styles from './ContentLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type ContentLayoutBottomProps = ComponentPropsWithRef<'h2'>;

export const ContentBottom = ({
  children,
  className,
}: ContentLayoutBottomProps) => {
  const classNames = clsx(styles['content-layout-bottom'], className);

  return <h2 className={classNames}>{children}</h2>;
};
