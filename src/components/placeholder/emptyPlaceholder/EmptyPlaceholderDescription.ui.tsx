import clsx from 'clsx';

import styles from './EmptyPlaceholder.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type EmptyPlaceholderDescriptionProps = ComponentPropsWithRef<'p'>;

export const EmptyPlaceholderDescription = ({
  className,
  children,
  ...rest
}: EmptyPlaceholderDescriptionProps) => {
  const classNames = clsx(styles.description, className);

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
