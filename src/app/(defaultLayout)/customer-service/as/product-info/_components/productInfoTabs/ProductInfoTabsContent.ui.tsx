import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ProductInfoTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductInfoTabsContentProps = ComponentPropsWithRef<
  typeof RadixTabs.Content
>;

export const ProductInfoTabsContent = ({
  className,
  ...rest
}: ProductInfoTabsContentProps) => (
  <RadixTabs.Content className={clsx(styles.content, className)} {...rest} />
);
