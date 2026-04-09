import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormAllProps = ComponentPropsWithRef<'div'>;

export const AgreeFormAll = ({
  className,
  children,
  ...rest
}: AgreeFormAllProps) => {
  const classNames = clsx(styles['agree-form-all'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
