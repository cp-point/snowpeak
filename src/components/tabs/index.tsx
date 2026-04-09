import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './Tabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TabsProps = ComponentPropsWithRef<typeof RadixTabs.Root> & {
  fullWidth?: boolean;
  syncHash?: boolean;
};

export const Tabs = ({
  fullWidth = false,
  className,
  children,
  ...rest
}: TabsProps) => {
  const classNames = clsx(styles.tabs, className, {
    [styles['is-full-width']]: fullWidth,
  });

  return (
    <RadixTabs.Root className={classNames} {...rest}>
      {children}
    </RadixTabs.Root>
  );
};
