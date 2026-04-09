import clsx from 'clsx';

import styles from './Tooltip.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TooltipTitleProps = ComponentPropsWithRef<'div'>;

export const TooltipTitle = ({ children, className }: TooltipTitleProps) => {
  const classNames = clsx(styles.title, className);

  return <div className={classNames}>{children}</div>;
};
