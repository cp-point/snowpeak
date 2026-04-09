import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormItemProps = ComponentPropsWithRef<'div'>;

export const AgreeFormItem = ({
  className,
  children,
  ...rest
}: AgreeFormItemProps) => {
  const classNames = clsx(styles['agree-form-item'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
