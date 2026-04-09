'use client';

import { useState } from 'react';

import { AgreeCampfieldTermsDialog } from '@/features/common/agreeCampfieldTermsDialog';
import { AgreePolicyDialog } from '@/features/common/agreePolicyDialog';
import { Button } from '@/components/buttons/button';
import { IconButton } from '@/components/buttons/iconButton';
import { Arrow, ResetIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';

import styles from './PaymentSummary.module.scss';

export interface PaymentSummaryData {
  title: string;
  subTitle: string;
  type: string;
  schedule: string;
  member: string;
  fee: string;
  options: {
    price: string;
    options: {
      label: string;
      value: string;
    }[];
  };
  discount: {
    price: string;
    options: {
      label: string;
      value: string;
    }[];
  };
  totalPrice: string;
  savingSppt: string;
  savingLvpt: string;
}

export interface PaymentSummaryProps {
  data: PaymentSummaryData;
}

export const PaymentSummary = ({ data }: PaymentSummaryProps) => {
  const [isOpenTerms, setIsOpenTerms] = useState(false);
  const [isOpenPolicy, setIsOpenPolicy] = useState(false);
  const [isCheckedTerms, setIsCheckedTerms] = useState(false);
  const [isCheckedPolicy, setIsCheckedPolicy] = useState(false);

  return (
    <div className={styles['payment-summary']}>
      <p className={styles['payment-summary-title']}>
        <span className={styles['payment-summary-title-sub']}>
          {data.subTitle}
        </span>
        <span className={styles['payment-summary-title-main']}>
          {data.title}
        </span>
      </p>
      <ul className={styles['info-list']}>
        <li>
          <div className={styles['info-list-item']}>
            <div className={styles['info-list-item-label']}>타입</div>
            <div className={styles['info-list-item-value']}>{data.type}</div>
          </div>
        </li>
        <li>
          <div className={styles['info-list-item']}>
            <div className={styles['info-list-item-label']}>일정</div>
            <div className={styles['info-list-item-value']}>
              {data.schedule}
            </div>
          </div>
        </li>
        <li>
          <div className={styles['info-list-item']}>
            <div className={styles['info-list-item-label']}>인원</div>
            <div className={styles['info-list-item-value']}>{data.member}</div>
          </div>
        </li>
        <li style={{ textAlign: 'right' }}>
          <button type="button" className={styles['info-list-reset-button']}>
            <ResetIcon className={styles['info-list-reset-button-icon']} />
            다시 선택하기
          </button>
        </li>
      </ul>
      <ul className={styles.list}>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>이용료</div>
            <div className={styles['list-item-value']}>
              {data.fee}
              <span>원</span>
            </div>
          </div>
        </li>
      </ul>
      <ul className={styles.list}>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>
              옵션 신청{' '}
              <button
                type="button"
                className={styles['list-item-delete-button']}
              >
                모두 삭제
              </button>
            </div>
            <div className={styles['list-item-value']}>
              {data.options.price}
              <span>원</span>
            </div>
          </div>
          <ul className={styles['sub-list']}>
            {data.options.options.map(option => (
              <li key={option.label}>
                <div className={styles['sub-list-item']}>
                  <div className={styles['sub-list-item-label']}>
                    {option.label}
                  </div>
                  <div className={styles['sub-list-item-value']}>
                    {option.value}
                    <span>원</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </li>
      </ul>
      <ul className={styles.list}>
        <li>
          <div className={styles['list-item']}>
            <div className={styles['list-item-label']}>할인 금액</div>
            <div className={styles['list-item-value']}>
              {data.discount.price}
              <span>원</span>
            </div>
          </div>
          <ul className={styles['sub-list']}>
            {data.discount.options.map(option => (
              <li key={option.label}>
                <div className={styles['sub-list-item']}>
                  <div className={styles['sub-list-item-label']}>
                    {option.label}
                  </div>
                  <div className={styles['sub-list-item-value']}>
                    {option.value}
                    <span>SPpt</span>
                  </div>
                </div>
              </li>
            ))}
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
              <div className={styles['total-item-label']}>적립 예정 LVpt</div>
              <div className={styles['total-item-value']}>
                {data.savingLvpt}
                <span>LVpt</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <dl className={styles.agree}>
        <dt className={styles['agree-title']}>약관 동의</dt>
        <dd className={styles['agree-content']}>
          <Checkbox
            size="small"
            checked={isCheckedTerms}
            onChange={event => {
              if (event.target.checked) {
                setIsOpenTerms(true);
              } else {
                setIsCheckedTerms(false);
              }
            }}
          >
            (필수)서비스 이용약관 동의
          </Checkbox>
          <IconButton
            onClick={() => {
              setIsOpenTerms(true);
            }}
          >
            <Arrow size="1.4rem" direction="right" />
          </IconButton>
        </dd>
        <dd className={styles['agree-content']}>
          <Checkbox
            size="small"
            checked={isCheckedPolicy}
            onChange={event => {
              if (event.target.checked) {
                setIsOpenPolicy(true);
              } else {
                setIsCheckedPolicy(false);
              }
            }}
          >
            (필수)개인정보 수집 및 이용 동의
          </Checkbox>
          <IconButton
            onClick={() => {
              setIsOpenPolicy(true);
            }}
          >
            <Arrow size="1.4rem" direction="right" />
          </IconButton>
        </dd>
      </dl>
      <div className={styles.action}>
        <Button block disabled={!isCheckedTerms || !isCheckedPolicy}>
          결제하기
        </Button>
      </div>

      <AgreeCampfieldTermsDialog
        open={isOpenTerms}
        onOpenChange={setIsOpenTerms}
        onAgree={() => {
          setIsCheckedTerms(true);
        }}
      />
      <AgreePolicyDialog
        open={isOpenPolicy}
        onOpenChange={setIsOpenPolicy}
        onAgree={() => {
          setIsCheckedPolicy(true);
        }}
      />
    </div>
  );
};
