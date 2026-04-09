'use client';

import { Root } from '@radix-ui/react-dialog';

import type { DialogProps as RadixDialogProps } from '@radix-ui/react-dialog';

export type DialogProps = RadixDialogProps;

export const Dialog = ({
  open,
  defaultOpen,
  children,
  ...rest
}: DialogProps) => (
  <Root open={open} defaultOpen={defaultOpen} {...rest}>
    {children}
  </Root>
);
