import clsx from 'clsx';

import styles from './CheckoutContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CheckoutContentHeaderHeadingProps = ComponentPropsWithRef<'div'>;

export const CheckoutContentHeaderHeading = ({
  className,
  children,
  ...rest
}: CheckoutContentHeaderHeadingProps) => {
  const classNames = clsx(styles.heading, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
