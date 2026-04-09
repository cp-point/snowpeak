import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ProductInfoTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductInfoTabsTriggerProps = ComponentPropsWithRef<
  typeof RadixTabs.Trigger
>;

export const ProductInfoTabsTrigger = ({
  className,
  ...rest
}: ProductInfoTabsTriggerProps) => {
  return (
    <RadixTabs.Trigger className={clsx(styles.trigger, className)} {...rest} />
  );
};
