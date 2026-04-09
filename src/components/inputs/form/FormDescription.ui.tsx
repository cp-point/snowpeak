import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormDescriptionProps = ComponentPropsWithRef<'p'>;

export const FormDescription = ({
  className,
  children,
  ...rest
}: FormDescriptionProps) => {
  const classNames = clsx(styles.description, className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
