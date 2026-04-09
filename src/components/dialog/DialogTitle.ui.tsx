import { Title } from '@radix-ui/react-dialog';
import clsx from 'clsx';

import styles from './Dialog.module.scss';

import type { DialogTitleProps as RadixDialogTitleProps } from '@radix-ui/react-dialog';

export type DialogTitleProps = RadixDialogTitleProps;

export const DialogTitle = ({ className, ...rest }: DialogTitleProps) => (
  <Title className={clsx(styles.title, className)} {...rest} />
);
