'use client';

import { useRef } from 'react';
import Image from 'next/image';

import { ProductInfoDialog } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoDialog';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { PlusIcon, SearchCancelIcon } from '@/components/icons';

import styles from './ProductInfoUpload.module.scss';

export interface ProductInfoUploadProps {
  data: string[];
}

export const ProductInfoUpload = ({ data }: ProductInfoUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={styles.container}>
      <div className={styles['image-list']}>
        {data.map((image, index) => (
          <div
            key={`preview-${index.toString()}`}
            className={styles['image-item']}
          >
            <Image
              src={image}
              alt={`업로드 이미지 ${(index + 1).toString()}`}
              className={styles.image}
              width={100}
              height={100}
            />
            <button
              type="button"
              className={styles['remove-button']}
              aria-label="이미지 삭제"
            >
              <SearchCancelIcon size="1.6rem" />
            </button>
          </div>
        ))}

        <button
          type="button"
          aria-label="이미지 추가"
          className={styles['add-button']}
          onClick={handleUpload}
        >
          <PlusIcon size="2.4rem" />
        </button>

        {/* 숨겨진 input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpg,image/jpeg,image/gif,image/tiff,image/bmp"
          multiple
          style={{ display: 'none' }}
        />
      </div>

      <div className={styles.info}>
        <span className={styles['info-text']}>
          ※ 10MB 이하의 파일만 업로드 가능하며, 최대 4개까지 업로드할 수
          있습니다.
        </span>
        <Dialog>
          <DialogTrigger asChild>
            <button type="button" className={styles['example-button']}>
              <span className={styles['example-text']}>사진 예시</span>
            </button>
          </DialogTrigger>
          <DialogContent maxWidth="80rem" className={styles['example-dialog']}>
            <DialogTitle>제품 이미지 예시</DialogTitle>
            <DialogBox>
              <ProductInfoDialog />
            </DialogBox>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};
