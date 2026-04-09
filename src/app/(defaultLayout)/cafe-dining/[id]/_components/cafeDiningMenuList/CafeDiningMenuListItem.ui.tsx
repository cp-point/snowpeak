'use client';

import { useState } from 'react';
import Image from 'next/image';

import { CafeDiningMenuDetailDialog } from '@/app/(defaultLayout)/cafe-dining/[id]/_components/cafeDiningMenuDetailDialog';
import { DimDiningIcon } from '@/components/icons';

import styles from './CafeDiningMenuList.module.scss';

const menuDetailDialogData = {
  title: '링귀니 크랩 로제 파스타',
  content: 'HTML 에디터 컨텐츠',
};

export interface CafeDiningMenuListItemItem {
  id: string;
  src: string;
  title: string;
  description: string;
  hasDetail: boolean;
}

export interface CafeDiningMenuListItemProps {
  item: CafeDiningMenuListItemItem;
}

export const CafeDiningMenuListItem = ({
  item,
}: CafeDiningMenuListItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li>
      <article className={styles.item}>
        <figure className={styles.image}>
          <Image alt={item.title} src={item.src} width={100} height={100} />
        </figure>
        <div className={styles.content}>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.description}>{item.description}</p>
        </div>
        {item.hasDetail && (
          <button
            type="button"
            className={styles['detail-button']}
            onClick={() => {
              setIsOpen(true);
              console.log('open');
            }}
          >
            <DimDiningIcon />
            <span className="hide">상세보기</span>
          </button>
        )}
      </article>
      <CafeDiningMenuDetailDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        data={menuDetailDialogData}
      />
    </li>
  );
};
