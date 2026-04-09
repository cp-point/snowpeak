'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import { OptionDetailDialog } from '@/app/(defaultLayout)/campfield/camps/checkout/info/_components/optionDetailDialog';
import { PlusIcon } from '@/components/icons';
import { Stepper } from '@/components/inputs/stepper';

import styles from './OptionList.module.scss';

const optionDetailDialogData = {
  title:
    '조식 서비스 (아동) 조식 서비스 (아동) 조식 서비스 (아동) 조식 서비스 (아동) 조식 서비스 (아동) 조식 서비스 (아동) 조식 서비스 (아동) ',
  subTitle: '토스트, 스크램블 에그, 오렌지 주스',
  content: 'HTML 에디터 컨텐츠',
};

export interface OptionListItemItem {
  id: number;
  image: string;
  title: string;
  option: string;
  price: string;
  hasDetail: boolean;
}

export interface OptionListItemProps {
  item: OptionListItemItem;
}

export const OptionListItem = ({ item }: OptionListItemProps) => {
  const [isOpenDetail, setIsOpenDetail] = useState(false);

  return (
    <>
      <li key={item.id} className={styles['list-li']}>
        <div className={styles['list-wrap']}>
          <div className={clsx(styles.inner, styles.reverse)}>
            <button
              className={styles['img-wrap']}
              onClick={() => {
                if (item.hasDetail) {
                  setIsOpenDetail(true);
                }
              }}
            >
              <Image
                priority
                src={item.image}
                width={80}
                height={80}
                alt="product"
                className={styles.img}
              />
              {item.hasDetail && (
                <span className={styles['img-dim']}>
                  <PlusIcon className={styles['img-dim-icon']} />
                </span>
              )}
            </button>
            <div className={styles.content}>
              <div className={clsx(styles.inner, styles.col)}>
                <span className={styles['title-wrap']}>{item.title}</span>
                <span className={styles.option}>
                  <span>{item.option}</span>
                </span>
                <span className={styles.price}>
                  <span>{item.price}</span>
                </span>
              </div>
              <div className={styles.stepper}>
                <Stepper size="small" />
              </div>
            </div>
          </div>
        </div>
      </li>

      {/* 옵션상세 모달 */}
      <OptionDetailDialog
        open={isOpenDetail}
        onOpenChange={setIsOpenDetail}
        data={optionDetailDialogData}
      />
    </>
  );
};
