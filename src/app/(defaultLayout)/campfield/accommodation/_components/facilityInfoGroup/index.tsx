import Image from 'next/image';

import { SectionTitle } from '../sectionTitle';
import styles from './FacilityInfoGroup.module.scss';

export const FacilityInfoGroup = ({ tabId }: { tabId: string }) => {
  const isJyubako = tabId === 'jyubako';

  return (
    <div>
      <SectionTitle>캠프필드 시설 정보</SectionTitle>
      <div className="visible-mob">
        <Image
          src={
            isJyubako
              ? '/img/campfield/accommodation/info-icon-list-jyubako.webp'
              : '/img/campfield/accommodation/info-icon-list.webp'
          }
          alt="캠프필드 시설 정보"
          width={688}
          height={546}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
      <div className={`${styles['image-wrap']} visible-pc`}>
        <Image
          src={
            isJyubako
              ? '/img/campfield/accommodation/info-icon-list-jyubako-pc.webp'
              : '/img/campfield/accommodation/info-icon-list-pc.webp'
          }
          alt="캠프필드 시설 정보"
          width={2560}
          height={222}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    </div>
  );
};
