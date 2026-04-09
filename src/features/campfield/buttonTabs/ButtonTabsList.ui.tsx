import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ButtonTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ButtonTabsListProps = ComponentPropsWithRef<
  typeof RadixTabs.List
> & {
  gap?: string;
};
export const ButtonTabsList = ({
  className,
  gap = '0.5rem',
  ...rest
}: ButtonTabsListProps) => (
  <RadixTabs.List
    className={clsx(styles.list, className)}
    {...rest}
    style={{ gap }}
  />
);
