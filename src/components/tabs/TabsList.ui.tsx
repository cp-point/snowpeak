import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './Tabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TabsListProps = ComponentPropsWithRef<typeof RadixTabs.List>;

export const TabsList = ({ className, ...rest }: TabsListProps) => (
  <RadixTabs.List className={clsx(styles.list, className)} {...rest} />
);
