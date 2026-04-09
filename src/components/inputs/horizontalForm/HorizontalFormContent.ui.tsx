import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormContentProps = ComponentPropsWithRef<'div'>;

export const HorizontalFormContent = ({
  children,
  ...rest
}: HorizontalFormContentProps) => {
  const classNames = clsx(styles.content, rest.className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
