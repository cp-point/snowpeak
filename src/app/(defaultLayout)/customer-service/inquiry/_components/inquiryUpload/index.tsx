import { useRef } from 'react';
import Image from 'next/image';

import { PlusIcon, SearchCancelIcon } from '@/components/icons';

import styles from './InquiryUpload.module.scss';

export interface InquiryUploadProps {
  data: string[];
}

export const InquiryUpload = ({ data }: InquiryUploadProps) => {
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
      </div>
    </div>
  );
};
