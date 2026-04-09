import clsx from 'clsx';

import { toString } from '@/libs/compat';

import styles from './PageHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type PageHeaderTitleProps = ComponentPropsWithRef<'h2'> & {
  size?: 1 | 2 | 3;
};

export const PageHeaderTitle = ({
  size = 3,
  children,
  ...rest
}: PageHeaderTitleProps) => {
  const classNames = clsx(styles.title, {
    [styles[`is-size-${toString(size)}`]]: size,
  });

  return (
    <h2 className={classNames} {...rest}>
      {children}
    </h2>
  );
};
