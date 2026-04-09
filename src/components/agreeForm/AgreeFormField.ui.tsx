import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormFieldProps = ComponentPropsWithRef<'div'>;

export const AgreeFormField = ({
  className,
  children,
  ...rest
}: AgreeFormFieldProps) => {
  const classNames = clsx(styles['agree-form-field'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
