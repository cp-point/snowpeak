import clsx from 'clsx';

import styles from './Tooltip.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TooltipDescriptionProps = ComponentPropsWithRef<'div'>;

export const TooltipDescription = ({
  children,
  className,
}: TooltipDescriptionProps) => {
  const classNames = clsx(styles.description, className);

  return <div className={classNames}>{children}</div>;
};
