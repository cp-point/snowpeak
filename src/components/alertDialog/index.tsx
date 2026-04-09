import * as RadixAlertDialog from '@radix-ui/react-alert-dialog';

import type { AlertDialogProps as RadixAlertDialogProps } from '@radix-ui/react-alert-dialog';

export type AlertDialogProps = RadixAlertDialogProps;

export const AlertDialog = ({ children, ...rest }: AlertDialogProps) => (
  <RadixAlertDialog.Root {...rest}>{children}</RadixAlertDialog.Root>
);
