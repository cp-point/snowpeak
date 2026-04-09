'use client';

import clsx from 'clsx';

import { ImageViewer } from '@/app/(defaultLayout)/campfield/camps/_components/imageViewer';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { PetIcon } from '@/components/icons';

import styles from './CampDetailDialog.module.scss';

import type { DialogProps as RadixDialogProps } from '@radix-ui/react-dialog';

export interface detailCampItem {
  title: string;
  editorContent: string;
  member: { label: string; txt: string };
  withPet: { label: string; txt: string };
  checkIn: { label: string; txt: string };
  checkOut: { label: string; txt: string };
  mapImage: {
    src: string;
    alt?: string;
  };
}

export interface CampDetailDialogProps extends RadixDialogProps {
  data: detailCampItem;
}

export const CampDetailDialog = ({ data, ...rest }: CampDetailDialogProps) => {
  return (
    <Dialog {...rest}>
      <DialogContent maxWidth={'100rem'}>
        <DialogTitle>사이트 정보</DialogTitle>
        <DialogBox>
          <div className={styles['detail-layer-content']}>
            <div className={styles['detail-layer-title']}>{data.title}</div>
            <div className={styles['detail-layer-editor-content']}>
              {data.editorContent}
            </div>
            {/* <div className={styles['detail-layer-subtitle']}>
              {data.detail.title}
            </div>
            <div className={styles['detail-layer-txt']}>{data.detail.txt}</div> */}
            <div className={styles['item-guide']}>
              <dl className={clsx(styles.info, styles['non-bullet'])}>
                <dt>
                  <span>{data.member.label}</span>
                </dt>
                <dd>{data.member.txt}</dd>
              </dl>
              <dl
                className={clsx(styles.info, styles['non-bullet'], styles.full)}
              >
                <dt>
                  <span>{data.checkIn.label}</span>
                </dt>
                <dd>{data.checkIn.txt}</dd>
                <dt className={styles['check-out']}>
                  <span>{data.checkOut.label}</span>
                </dt>
                <dd>{data.checkOut.txt}</dd>
              </dl>
              <dl
                className={clsx(styles.info, styles['non-bullet'], styles.full)}
              >
                <dt>
                  <span className="hide">{data.withPet.label}</span>
                  <PetIcon size="2rem" />
                </dt>
                <dd>{data.withPet.txt}</dd>
              </dl>
            </div>
            <ImageViewer src={data.mapImage.src} alt={data.mapImage.alt} />
          </div>
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
