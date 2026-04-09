'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Swiper } from 'swiper';
import { Navigation } from 'swiper/modules';

import { ShareDialog } from '@/features/common/shareDialog';
import { IconButton } from '@/components/buttons/iconButton';
import { ShareIcon } from '@/components/icons';
import { Tag } from '@/components/others/tag';

import styles from './BoardDetail.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface BoardDetailData {
  title: string;
  subTitle: string;
  date: string;
  type: 'gear' | 'apparel';
  editorContent: TrustedHTML | string;
}

interface BoardDetailProps extends ComponentPropsWithRef<'div'> {
  data: BoardDetailData;
}

export const BoardDetail = ({ data, className, ...rest }: BoardDetailProps) => {
  const classNames = clsx(styles['board-detail'], className);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);

  useEffect(() => {
    const swiper = new Swiper('.products-swiper', {
      loop: true,
      modules: [Navigation],
      navigation: {
        nextEl: '.products-swiper .swiper-button-next',
        prevEl: '.products-swiper .swiper-button-prev',
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <div className={classNames} {...rest}>
      <div className={styles.header}>
        <div className={styles['header-top']}>
          {data.type === 'apparel' && <Tag size="small">Apparel</Tag>}
          {data.type === 'gear' && <Tag size="small">Gear</Tag>}
        </div>
        <h2 className={styles.title}>
          {data.title}
          <span className={styles['sub-title']}>{data.subTitle}</span>
          <IconButton
            onClick={() => {
              setIsShareDialogOpen(true);
            }}
            className={styles['share-button']}
          >
            <ShareIcon />
          </IconButton>
        </h2>
        <div className={styles.date}>{data.date}</div>
      </div>
      <div
        className={clsx(styles['content-area'], 'board-editor-content')}
        dangerouslySetInnerHTML={{ __html: data.editorContent }}
      />
      <ShareDialog
        open={isShareDialogOpen}
        onOpenChange={setIsShareDialogOpen}
      />
    </div>
  );
};
