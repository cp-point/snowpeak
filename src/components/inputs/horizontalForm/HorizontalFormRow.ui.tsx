import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormRowProps = ComponentPropsWithRef<'div'>;

export const HorizontalFormRow = ({
  children,
  ...rest
}: HorizontalFormRowProps) => {
  const classNames = clsx(styles.row, rest.className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
