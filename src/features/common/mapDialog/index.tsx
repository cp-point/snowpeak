import clsx from 'clsx';

import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { LocationIcon, PhoneIcon, TimeIcon } from '@/components/icons';

import styles from './MapDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

export interface MapDialogData {
  name: string;
  address: string;
  time: string;
  phone: string;
}

export interface MapDialogProps extends DialogProps {
  data: MapDialogData;
}

export const MapDialog = ({ data, ...rest }: MapDialogProps) => {
  return (
    <Dialog {...rest}>
      <DialogContent maxWidth="100rem">
        <DialogTitle>지도</DialogTitle>
        <DialogBox>
          <h2 className={styles.title}>{data.name}</h2>
          <dl className={styles.info}>
            <div className={clsx(styles['info-item'], styles.address)}>
              <dt className={styles.tit}>
                <LocationIcon className={styles.icon} />
              </dt>
              <dd className={styles.con}>{data.address}</dd>
            </div>
            <div className={clsx(styles['info-item'], styles.time)}>
              <dt className={styles.tit}>
                <TimeIcon className={styles.icon} />
                영업 시간 :
              </dt>
              <dd className={styles.con}>{data.time}</dd>
            </div>
            <div className={clsx(styles['info-item'], styles.phone)}>
              <dt className={styles.tit}>
                <PhoneIcon className={styles.icon} />
                전화번호 :
              </dt>
              <dd className={styles.con}>{data.phone}</dd>
            </div>
          </dl>
          <div>kakaomap</div>
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
