import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ButtonTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ButtonTabsContentProps = ComponentPropsWithRef<
  typeof RadixTabs.Content
>;

export const ButtonTabsContent = ({
  className,
  ...rest
}: ButtonTabsContentProps) => (
  <RadixTabs.Content className={clsx(styles.content, className)} {...rest} />
);
