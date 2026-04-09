import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ButtonTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ButtonTabsProps = ComponentPropsWithRef<typeof RadixTabs.Root> & {
  fullWidth?: boolean;
  syncHash?: boolean;
};

export const ButtonTabs = ({
  className,
  children,
  ...rest
}: ButtonTabsProps) => {
  const classNames = clsx(styles.tabs, className);

  return (
    <RadixTabs.Root className={classNames} {...rest}>
      {children}
    </RadixTabs.Root>
  );
};
