'use client';

import { useState } from 'react';

import { ApplyCompanyDialog } from '@/app/(defaultLayout)/company/recruit/_components/applyCompanyDialog';
import { Button } from '@/components/buttons/button';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { DownloadIcon } from '@/components/icons';

import styles from './ApplyCompany.module.scss';

export const ApplyCompany = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles['apply-company']}>
      <p className={styles['sub-title']}>스노우피크 코리아 공개채용</p>
      <h4 className={styles.title}>
        당신의 열정이 더해질 때, <br />
        우리의 캠핑은 더욱 완벽해집니다.
      </h4>
      <div className={styles.actions}>
        <Button
          variant="outline"
          onClick={() => {
            setIsOpen(true);
          }}
        >
          지원하기
        </Button>
        <Anchor href="#" target="_blank">
          입사지원서 다운로드
          <DownloadIcon />
        </Anchor>
      </div>
      <ApplyCompanyDialog open={isOpen} onOpenChange={setIsOpen} />
    </section>
  );
};
