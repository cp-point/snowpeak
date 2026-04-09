import { MapMarkerIcon } from '@/components/icons';

import styles from './CheckoutAddress.module.scss';

export const CheckoutAddress = () => {
  return (
    <dl className={styles['checkout-address']}>
      <dt className={styles['checkout-address-title']}>에버랜드 캠프필드</dt>
      <dd className={styles['checkout-address-content']}>
        <MapMarkerIcon />
        경기 용인시 처인구 포곡읍 에버랜드로 388
      </dd>
    </dl>
  );
};
