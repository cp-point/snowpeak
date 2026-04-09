import { useState } from 'react';
import clsx from 'clsx';

import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { Datepicker } from '@/components/inputs/datepicker';

import styles from './rangeFilter.module.scss';

const PERIODS = ['1개월', '3개월', '6개월', '1년'];

export const RangeFilter = () => {
  const [activePeriod, setActivePeriod] = useState('1개월');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleCancel = () => {
    setShowConfirmDialog(false);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
  };

  return (
    <div className={styles['range-filter-wrap']}>
      <div className={styles['btn-wrap']}>
        {PERIODS.map(period => (
          <button
            key={period}
            className={clsx(
              styles.btn,
              styles.range,
              period === activePeriod && styles.active,
            )}
            onClick={() => {
              setActivePeriod(period);
            }}
          >
            {period}
          </button>
        ))}
      </div>
      <div className={styles.left}>
        <div className={styles['datepicker-wrap']}>
          <Datepicker
            className={styles.datepicker}
            defaultValue={new Date('2025-06-16T08:37:13.748Z')}
          />
          <span>~</span>
          <Datepicker
            className={styles.datepicker}
            defaultValue={new Date('2025-06-16T08:37:13.748Z')}
          />
        </div>
        <button
          className={clsx(styles.btn, styles.search)}
          onClick={() => {
            setShowConfirmDialog(true);
          }}
        >
          조회
        </button>
      </div>

      {showConfirmDialog && (
        <ConfirmDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          description="최대 조회 가능한 기간은 12개월입니다."
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          confirmLabel="확인"
          cancelLabel=""
        />
      )}
    </div>
  );
};
