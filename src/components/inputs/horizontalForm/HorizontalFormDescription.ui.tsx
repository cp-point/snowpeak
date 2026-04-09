import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormDescriptionProps = ComponentPropsWithRef<'p'>;

export const HorizontalFormDescription = ({
  children,
  ...rest
}: HorizontalFormDescriptionProps) => {
  const classNames = clsx(styles.description, rest.className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
