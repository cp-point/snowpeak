import clsx from 'clsx';

import styles from './CustomerServiceContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CustomerServiceContentHeaderHeadingProps =
  ComponentPropsWithRef<'div'>;

export const CustomerServiceContentHeaderHeading = ({
  className,
  children,
  ...rest
}: CustomerServiceContentHeaderHeadingProps) => {
  const classNames = clsx(styles.heading, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
