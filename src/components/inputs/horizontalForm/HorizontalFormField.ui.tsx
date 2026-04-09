import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormFieldProps = ComponentPropsWithRef<'div'>;

export const HorizontalFormField = ({
  children,
  ...rest
}: HorizontalFormFieldProps) => {
  const classNames = clsx(styles.field, rest.className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
