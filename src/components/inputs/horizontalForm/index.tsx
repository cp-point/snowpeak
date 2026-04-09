import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface HorizontalFormProps extends ComponentPropsWithRef<'form'> {
  rowGap?: string;
  columnGap?: string;
}

export const HorizontalForm = ({
  rowGap = '3rem',
  columnGap = '3rem',
  style,
  children,
  ...rest
}: HorizontalFormProps) => {
  const classNames = clsx(styles['horizontal-form'], rest.className);

  return (
    <form
      className={classNames}
      style={{
        '--horizontal-form-pc-row-gap': rowGap,
        '--horizontal-form-pc-column-gap': columnGap,
        ...style,
      }}
      {...rest}
    >
      {children}
    </form>
  );
};
