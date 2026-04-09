import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './Tabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TabsTriggerProps = ComponentPropsWithRef<typeof RadixTabs.Trigger>;

export const TabsTrigger = ({ className, ...rest }: TabsTriggerProps) => {
  return (
    <RadixTabs.Trigger className={clsx(styles.trigger, className)} {...rest} />
  );
};
