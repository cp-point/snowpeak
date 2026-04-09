import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormMessageProps = ComponentPropsWithRef<'p'>;

export const HorizontalFormMessage = ({
  children,
  ...rest
}: HorizontalFormMessageProps) => {
  const classNames = clsx(styles.message, rest.className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
