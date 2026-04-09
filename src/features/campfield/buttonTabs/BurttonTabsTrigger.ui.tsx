import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import styles from './ButtonTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ButtonTabsTriggerProps = ComponentPropsWithRef<
  typeof RadixTabs.Trigger
>;

export const ButtonTabsTrigger = ({
  className,
  ...rest
}: ButtonTabsTriggerProps) => {
  return (
    <RadixTabs.Trigger className={clsx(styles.trigger, className)} {...rest} />
  );
};
