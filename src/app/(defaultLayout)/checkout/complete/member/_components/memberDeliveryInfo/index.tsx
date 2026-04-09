import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { InfoList } from '@/components/list/infoList';

import styles from './MemberDeliveryInfo.module.scss';

const infoItems = [
  { label: '이름', value: '홍설희' },
  { label: '연락처', value: '010-1234-5678' },
  {
    label: '주소',
    value: '부산 강서구 녹산산단382로14번가길 29(송정동) 1층 미금기업',
  },
  {
    label: '배송 메세지',
    value: '배송 전 연락부탁드립니다. 지정일 맞춰서 할 수 있는지 확인하려고요.',
  },
];

export const MemberDeliveryInfo = () => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            배송지 정보
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <InfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="12.8rem"
        items={infoItems}
      />
    </>
  );
};
