import clsx from 'clsx';

import { WarningCircleIcon } from '@/components/icons';

import styles from './EmptyPlaceholder.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type EmptyPlaceholderWarningIconProps = ComponentPropsWithRef<'svg'>;

export const EmptyPlaceholderWarningIcon = ({
  className,
  ...rest
}: EmptyPlaceholderWarningIconProps) => {
  const classNames = clsx(styles.icon, className);

  return <WarningCircleIcon className={classNames} {...rest} />;
};
