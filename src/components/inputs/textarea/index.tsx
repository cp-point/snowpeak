import clsx from 'clsx';

import styles from './Textarea.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  block?: boolean;
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  valid?: boolean;
  invalid?: boolean;
}

export const Textarea = ({
  className,
  block,
  size = 'medium',
  valid,
  invalid,
  ...restProps
}: TextareaProps) => {
  const classNames = {
    textarea: clsx(
      styles.textarea,
      {
        [styles.block]: block,
        [styles[size]]: size !== 'medium',
        [styles['is-valid']]: valid,
        [styles['is-invalid']]: invalid,
      },
      className,
    ),
  };

  return (
    <textarea
      className={classNames.textarea}
      aria-invalid={invalid}
      {...restProps}
    />
  );
};
