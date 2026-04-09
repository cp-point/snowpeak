import clsx from 'clsx';

import styles from './TextField.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface TextFieldProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  block?: boolean;
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  variant?: 'default' | 'underline';
  valid?: boolean;
  invalid?: boolean;
}

export const TextField = ({
  type = 'text',
  size = 'medium',
  className,
  block,
  variant = 'default',
  valid,
  invalid,
  ...rest
}: TextFieldProps) => {
  const classNames = {
    textField: clsx(
      styles['text-field'],
      {
        [styles.block]: block,
        [styles.underline]: variant === 'underline',
        [styles[size]]: size !== 'medium',
        [styles['is-valid']]: valid,
        [styles['is-invalid']]: invalid,
      },
      className,
    ),
  };

  return (
    <input
      type={type}
      className={classNames.textField}
      aria-invalid={invalid}
      {...rest}
    />
  );
};
