import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog';
import clsx from 'clsx';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { FormActions } from '@/components/inputs/form/FormActions.ui';

import styles from './ConfirmDialog.module.scss';

import type { ReactNode } from 'react';

interface ConfirmDialogProps {
  open?: boolean;
  title?: string;
  onOpenChange?: (open: boolean) => void;
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelLabel?: string;
  confirmLabel?: string;
  className?: string;
  description?: ReactNode;
  maxWidth?: string;
}

export const ConfirmDialog = ({
  open,
  title,
  maxWidth = '40rem',
  onOpenChange,
  onCancel,
  onConfirm,
  cancelLabel,
  confirmLabel = '확인',
  className,
  description = '이 작업을 진행하시겠습니까?',
}: ConfirmDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        maxWidth="40rem"
        className={styles.content}
        style={{ maxWidth: maxWidth }}
      >
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription className={styles['dialog-desc']}>
          {description}
        </DialogDescription>
        <FormActions className={clsx(styles['form-actions'], className)}>
          {cancelLabel && (
            <Button type="button" color="gray" block onClick={onCancel}>
              {cancelLabel}
            </Button>
          )}
          {confirmLabel && (
            <Button type="button" block onClick={onConfirm}>
              {confirmLabel}
            </Button>
          )}
        </FormActions>
      </DialogContent>
    </Dialog>
  );
};
