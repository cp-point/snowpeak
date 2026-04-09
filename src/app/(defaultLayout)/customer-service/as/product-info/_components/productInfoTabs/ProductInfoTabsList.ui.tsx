import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ProductInfoTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductInfoTabsListProps = ComponentPropsWithRef<
  typeof RadixTabs.List
>;

export const ProductInfoTabsList = ({
  className,
  ...rest
}: ProductInfoTabsListProps) => (
  <RadixTabs.List className={clsx(styles.list, className)} {...rest} />
);
