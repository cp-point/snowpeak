import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormActionsProps = ComponentPropsWithRef<'div'>;

export const FormActions = ({
  className,
  children,
  ...rest
}: FormActionsProps) => {
  const classNames = clsx(styles.actions, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
