import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormDividerProps = ComponentPropsWithRef<'div'>;

export const AgreeFormDivider = ({
  className,
  ...rest
}: AgreeFormDividerProps) => {
  const classNames = clsx(styles['agree-form-divider'], className);

  return <div className={classNames} {...rest} />;
};
