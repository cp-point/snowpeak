import { InfoList } from '@/app/(defaultLayout)/campfield/snowpeak-go/checkout/complete/_components/infoList';

import styles from './DeliveryInfo.module.scss';

const infoListData = {
  date: '2024.11.19 (화)',
  member: '인원 2명',
  options: [
    {
      id: '1',
      value: '피크닉 도시락 2개',
    },
    {
      id: '2',
      value: '피크닉 도시락 2개',
    },
  ],
  totalPrice: '100,000',
  sppt: '999,999',
  lvpt: '999,999',
};

export const DeliveryInfo = () => {
  return <InfoList className={styles['info-list']} data={infoListData} />;
};
