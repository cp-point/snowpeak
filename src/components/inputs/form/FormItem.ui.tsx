import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormItemProps = ComponentPropsWithRef<'div'>;

export const FormItem = ({ className, children, ...rest }: FormItemProps) => {
  const classNames = clsx(styles.item, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
