'use client';

import clsx from 'clsx';
import Image from 'next/image';

import { PlusIcon } from '@/components/icons';
import { Stepper } from '@/components/inputs/stepper';

import styles from './OptionList.module.scss';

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
  return (
    <>
      <li key={item.id} className={styles['list-li']}>
        <div className={styles['list-wrap']}>
          <div className={clsx(styles.inner, styles.reverse)}>
            <button
              className={styles['img-wrap']}
              onClick={() => {
                if (item.hasDetail) {
                  // setIsOpenCampDetailDialog(true);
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

      {/* 사이트 정보 모달 */}
    </>
  );
};
