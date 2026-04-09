import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './Tabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TabsContentProps = ComponentPropsWithRef<typeof RadixTabs.Content>;

export const TabsContent = ({ className, ...rest }: TabsContentProps) => (
  <RadixTabs.Content className={clsx(styles.content, className)} {...rest} />
);
