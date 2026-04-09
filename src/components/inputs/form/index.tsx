import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormProps = ComponentPropsWithRef<'form'>;

export const Form = ({ className, children, ...rest }: FormProps) => {
  const classNames = clsx(styles.form, className);

  return (
    <form className={classNames} {...rest}>
      {children}
    </form>
  );
};
