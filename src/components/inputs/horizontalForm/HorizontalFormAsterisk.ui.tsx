import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormAsteriskProps = ComponentPropsWithRef<'span'>;

export const HorizontalFormAsterisk = ({
  className,
  ...rest
}: HorizontalFormAsteriskProps) => {
  const classNames = clsx(styles.asterisk, className);

  return (
    <span className={classNames} {...rest}>
      *
    </span>
  );
};
