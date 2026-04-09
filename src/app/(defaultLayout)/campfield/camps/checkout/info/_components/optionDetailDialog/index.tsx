import { OptionImageSlider } from '@/app/(defaultLayout)/campfield/camps/checkout/info/_components/optionImageSlider';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';

import styles from './OptionDetailDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

const optionImageSliderData = [
  {
    id: '1',
    src: '/@dummy/img/option-detail-product.jpg',
  },
  {
    id: '2',
    src: '/@dummy/img/option-detail-product.jpg',
  },
  {
    id: '3',
    src: '/@dummy/img/option-detail-product.jpg',
  },
];

export interface OptionDetailDialogData {
  title: string;
  subTitle: string;
  content: string;
}

export interface OptionDetailDialogProps extends DialogProps {
  data: OptionDetailDialogData;
}

export const OptionDetailDialog = ({
  data,
  ...rest
}: OptionDetailDialogProps) => {
  return (
    <Dialog {...rest}>
      <DialogContent>
        <DialogTitle>옵션 상세</DialogTitle>
        <DialogBox>
          <p className={styles.title}>{data.title}</p>
          <OptionImageSlider slides={optionImageSliderData} />
          <p className={styles['sub-title']}>{data.subTitle}</p>
          <div
            dangerouslySetInnerHTML={{
              __html: data.content,
            }}
          />
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
