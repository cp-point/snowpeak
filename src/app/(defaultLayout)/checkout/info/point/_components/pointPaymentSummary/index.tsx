import { Button } from '@/components/buttons/button';

import styles from './PointPaymentSummary.module.scss';

interface PointPaymentSummaryData {
  totalPrice: string;
}

interface PointPaymentSummaryProps {
  data: PointPaymentSummaryData;
}

export const PointPaymentSummary = ({ data }: PointPaymentSummaryProps) => {
  return (
    <div className={styles['point-payment-summary']}>
      <div className={styles.total}>
        <div className={styles['total-main']}>
          <div className={styles['total-main-label']}>최종 결제 금액</div>
          <div className={styles['total-main-value']}>
            {data.totalPrice}
            <span>SPpt</span>
          </div>
        </div>
      </div>
      <div className={styles.action}>
        <Button block>결제하기</Button>
      </div>
    </div>
  );
};
