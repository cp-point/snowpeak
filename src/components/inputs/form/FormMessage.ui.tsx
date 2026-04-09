import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormMessageProps = ComponentPropsWithRef<'p'>;

export const FormMessage = ({
  className,
  children,
  ...rest
}: FormMessageProps) => {
  const classNames = clsx(styles.message, className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
