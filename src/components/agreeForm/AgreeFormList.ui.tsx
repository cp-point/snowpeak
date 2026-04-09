import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormListProps = ComponentPropsWithRef<'div'>;

export const AgreeFormList = ({
  className,
  children,
  ...rest
}: AgreeFormListProps) => {
  const classNames = clsx(styles['agree-form-list'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
