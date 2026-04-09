import { InfoList } from '@/app/(defaultLayout)/campfield/camps/checkout/complete/_components/infoList';

import styles from './DeliveryInfo.module.scss';

const infoListData = {
  date: '2024.12.13 (금) ~ 2024.12.15 (일) 2박',
  checkInOut: '체크인 14:00 체크아웃 11:00',
  member: '성인 2명, 아동 1명',
  pet: '반려견과 함께',
  car: '1234 가1234',
  options: [
    {
      id: '1',
      value: '조식 서비스 (성인) 2개',
    },
    {
      id: '2',
      value: '조식 서비스 (아동) 2개',
    },
  ],
  totalPrice: '100,000',
  sppt: '999,999',
  lvpt: '999,999',
};

export const DeliveryInfo = () => {
  return <InfoList className={styles['info-list']} data={infoListData} />;
};
