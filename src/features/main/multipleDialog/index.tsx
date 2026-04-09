import {
  Content,
  Dialog,
  Overlay,
  Portal,
  Title,
} from '@radix-ui/react-dialog';

import styles from './MultipleDialog.module.scss';
import { MultipleDialogItem } from './MultipleDialogItem.ui';

import type { DialogProps } from '@radix-ui/react-dialog';
import type {
  MultipleDialogItemData,
  MultipleDialogItemOnClose,
} from './MultipleDialogItem.ui';

export interface MultipleDialogProps extends DialogProps {
  items: MultipleDialogItemData[];
  onClose?: MultipleDialogItemOnClose;
}

export const MultipleDialog = ({
  items,
  onClose,
  ...rest
}: MultipleDialogProps) => {
  return (
    <Dialog {...rest}>
      <Portal>
        <Overlay className={styles.overlay} />
        <Title className="hide">메이페이지 모달</Title>
        <Content className={styles.content}>
          {items.map(
            (item, index) =>
              item.isOpen && (
                <MultipleDialogItem
                  key={item.title}
                  data={item}
                  onClose={onClose}
                  style={{
                    zIndex: items.length - index,
                  }}
                />
              ),
          )}
        </Content>
      </Portal>
    </Dialog>
  );
};
