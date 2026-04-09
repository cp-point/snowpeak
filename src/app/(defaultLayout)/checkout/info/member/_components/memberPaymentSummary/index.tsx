import { Button } from '@/components/buttons/button';

import styles from './MemberPaymentSummary.module.scss';

interface MemberPaymentSummaryData {
  totalProductPrice: string;
  deliveryFee: string;
  discountPrice: string;
  productDiscount: string;
  productCoupon: string;
  spptUse: string;
  totalPrice: string;
  savingSppt: string;
  additionalSppt: string;
  savingLvpt: string;
}

interface MemberPaymentSummaryProps {
  data: MemberPaymentSummaryData;
}

export const MemberPaymentSummary = ({ data }: MemberPaymentSummaryProps) => {
  return (
    <div className={styles['member-payment-summary']}>
      <ul className={styles.list}>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>총 상품 금액</div>
            <div className={styles['list-item-value']}>
              {data.totalProductPrice}
              <span>원</span>
            </div>
          </div>
        </li>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>배송비</div>
            <div className={styles['list-item-value']}>
              {data.deliveryFee}
              <span>원</span>
            </div>
          </div>
        </li>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>할인금액</div>
            <div className={styles['list-item-value']}>
              {data.discountPrice}
              <span>원</span>
            </div>
          </div>
          <ul className={styles['sub-list']}>
            <li>
              <div className={styles['sub-list-item']}>
                <div className={styles['sub-list-item-label']}>상품 할인</div>
                <div className={styles['sub-list-item-value']}>
                  {data.productDiscount}
                  <span>원</span>
                </div>
              </div>
            </li>
            <li>
              <div className={styles['sub-list-item']}>
                <div className={styles['sub-list-item-label']}>상품 쿠폰</div>
                <div className={styles['sub-list-item-value']}>
                  {data.productCoupon}
                  <span>원</span>
                </div>
              </div>
            </li>
            <li>
              <div className={styles['sub-list-item']}>
                <div className={styles['sub-list-item-label']}>SPpt 사용</div>
                <div className={styles['sub-list-item-value']}>
                  {data.spptUse}
                  <span>SPpt</span>
                </div>
              </div>
            </li>
          </ul>
        </li>
      </ul>
      <div className={styles.total}>
        <div className={styles['total-main']}>
          <div className={styles['total-main-label']}>최종 결제 금액</div>
          <div className={styles['total-main-value']}>
            {data.totalPrice}
            <span>원</span>
          </div>
        </div>
        <ul className={styles['total-list']}>
          <li>
            <div className={styles['total-item']}>
              <div className={styles['total-item-label']}>적립 예정 SPpt</div>
              <div className={styles['total-item-value']}>
                {data.savingSppt}
                <span>SPpt</span>
              </div>
            </div>
          </li>
          <li>
            <div className={styles['total-item']}>
              <div className={styles['total-item-label']}>추가 적립 SPpt</div>
              <div className={styles['total-item-value']}>
                {data.additionalSppt}
                <span>SPpt</span>
              </div>
            </div>
          </li>
          <li>
            <div className={styles['total-item']}>
              <div className={styles['total-item-label']}>적립 예정 LVpt</div>
              <div className={styles['total-item-value']}>
                {data.savingLvpt}
                <span>LVpt</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <div className={styles.action}>
        <Button block>결제하기</Button>
      </div>
    </div>
  );
};
