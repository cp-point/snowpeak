import clsx from 'clsx';

import styles from './ContentLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type ContentLayoutHeadingProps = ComponentPropsWithRef<'h2'>;

export const ContentHead = ({
  children,
  className,
}: ContentLayoutHeadingProps) => {
  const classNames = clsx(styles['content-layout-head'], className);

  return <h2 className={classNames}>{children}</h2>;
};
