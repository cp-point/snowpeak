import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type HorizontalFormActionsProps = ComponentPropsWithRef<'div'>;

export const HorizontalFormActions = ({
  children,
  ...rest
}: HorizontalFormActionsProps) => {
  const classNames = clsx(styles.actions, rest.className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
