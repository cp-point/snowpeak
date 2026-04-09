import { Trigger } from '@radix-ui/react-dialog';
import clsx from 'clsx';

import styles from './Dialog.module.scss';

import type { DialogTriggerProps as RadixDialogTriggerProps } from '@radix-ui/react-dialog';

export type DialogTriggerProps = RadixDialogTriggerProps;

export const DialogTrigger = ({ className, ...rest }: DialogTriggerProps) => (
  <Trigger className={clsx(styles.trigger, className)} {...rest} />
);
