'use client';

import { useState } from 'react';
import clsx from 'clsx';
import Link from 'next/link';

import { BoardBottom } from '@/features/mypage/BoardBottom';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { DownloadIcon } from '@/components/icons';
import { Tag } from '@/components/others/tag';
import { useBreakpoint } from '@/libs/mediaQuery';

import { ConfirmDialog } from '../confirmDialog';
import styles from './InquiryBoardDetail.module.scss';

import type { Route } from 'next/types';
import type { ComponentPropsWithRef } from 'react';

interface InquiryDetailNavItem {
  title: string;
  href?: Route;
}

export interface InquiryDetailData {
  title: string;
  sub: string;
  date: string;
  isNotice?: boolean;
  listHref: Route;
  editorContent: TrustedHTML | string;
  replyContent: TrustedHTML | string;
  prev?: InquiryDetailNavItem;
  next?: InquiryDetailNavItem;
  attachments?: {
    filename: string;
    url: string;
  }[];
  replyAttachments?: {
    filename: string;
    url: string;
  }[];
}

interface InquiryDetailProps extends ComponentPropsWithRef<'div'> {
  data: InquiryDetailData;
}

export const InquiryBoardDetail = ({
  data,
  className,
  ...rest
}: InquiryDetailProps) => {
  const classNames = clsx(styles['board-detail'], className);

  const isPc = useBreakpoint('pc');

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
  };

  return (
    <div className={classNames} {...rest}>
      <div className={styles.header}>
        <div className={styles['header-top']}>
          {data.isNotice && (
            <Tag color="gray" className={styles.tag}>
              답변대기중
            </Tag>
          )}
        </div>
        <h2 className={styles.title}>
          <span className={styles.sub}>{data.sub}</span>
          {isPc && <span className={styles.line}></span>}
          {data.title}
        </h2>
        <div className={styles.date}>{data.date}</div>
      </div>
      <div className={styles['content-area']}>
        <div dangerouslySetInnerHTML={{ __html: data.editorContent }} />
        {data.attachments && data.attachments.length > 0 && (
          <div className={styles['attachments-wrap']}>
            <h3 className={styles['attachments-title']}>첨부파일</h3>
            <ul className={styles['attachments-list']}>
              {data.attachments.map((file, index) => (
                <li key={index} className={styles['attachments-item']}>
                  <Link href={file.url} className={styles['link-wrap']}>
                    <span className={styles.link}>{file.filename}</span>
                    <DownloadIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={styles['reply-area']}>
        <div className={styles['reply-head']}>
          <div className={styles['reply-title-wrap']}>
            <Tag className={styles['reply-tag']}>답변</Tag>
            <h2 className={styles['reply-title']}>포인트 문의 답변</h2>
          </div>
          <span className={styles['reply-date']}>관리자 | 2024.11.22</span>
        </div>
        <div className={styles['content-reply']}>
          <div dangerouslySetInnerHTML={{ __html: data.replyContent }} />
          {data.replyAttachments && data.replyAttachments.length > 0 && (
            <div className={styles['attachments-wrap']}>
              <h3 className={styles['attachments-title']}>첨부파일</h3>
              <ul className={styles['attachments-list']}>
                {data.replyAttachments.map((file, index) => (
                  <li key={index} className={styles['attachments-item']}>
                    <Link href={file.url} className={styles['link-wrap']}>
                      <span className={styles.link}>{file.filename}</span>
                      <DownloadIcon />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <BoardBottom>
        <Anchor
          href="#"
          size="xsmall"
          className={styles['bottom-link']}
          style={{ width: '16rem' }}
          color="gray"
          onClick={() => {
            setShowConfirmDialog(true);
          }}
        >
          삭제
        </Anchor>
      </BoardBottom>
      <div className={styles['button-area']}>
        <Anchor
          size="large"
          block
          href={data.listHref}
          className={styles['list-button']}
        >
          목록
        </Anchor>
      </div>
      {showConfirmDialog && (
        <ConfirmDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          description="삭제하시겠습니까?"
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          confirmLabel="확인"
          cancelLabel=""
        />
      )}
    </div>
  );
};
