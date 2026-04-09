import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type FormAsteriskProps = ComponentPropsWithRef<'span'>;

export const FormAsterisk = ({ className, ...rest }: FormAsteriskProps) => {
  const classNames = clsx(styles.asterisk, className);

  return (
    <span className={classNames} {...rest}>
      *
    </span>
  );
};
