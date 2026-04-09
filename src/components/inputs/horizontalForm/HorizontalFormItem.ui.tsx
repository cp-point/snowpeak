import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormItemProps = ComponentPropsWithRef<'div'>;

export const HorizontalFormItem = ({
  children,
  ...rest
}: HorizontalFormItemProps) => {
  const classNames = clsx(styles.item, rest.className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
