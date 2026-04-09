import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormFieldProps = ComponentPropsWithRef<'div'>;

export const FormField = ({ className, children, ...rest }: FormFieldProps) => {
  const classNames = clsx(styles.field, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
