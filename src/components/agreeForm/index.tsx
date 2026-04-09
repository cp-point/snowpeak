import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormProps = ComponentPropsWithRef<'form'>;

export const AgreeForm = ({ className, children, ...rest }: AgreeFormProps) => {
  const classNames = clsx(styles['agree-form'], className);

  return (
    <form className={classNames} {...rest}>
      {children}
    </form>
  );
};
