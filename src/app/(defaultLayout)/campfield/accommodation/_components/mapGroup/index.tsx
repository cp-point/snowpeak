import {
  AshDisposalIcon,
  InformationIcon,
  ParkingIcon,
  RecycleIcon,
  ShowerIcon,
  SinkIcon,
  SmokingIcon,
  ToiletIcon,
} from '@/components/icons';

import { AccommodationImageViewer } from '../accommodationImageViewer';
import { SectionTitle } from '../sectionTitle';
import styles from './MapGroup.module.scss';

export interface MapGroupProps {
  mapImage: string;
  mapFocus: {
    top: number;
    left: number;
    zoom: number;
  };
}

export const MapGroup = ({ mapImage, mapFocus }: MapGroupProps) => {
  return (
    <div>
      <SectionTitle>배치도</SectionTitle>
      <div className={styles['map-group']}>
        <AccommodationImageViewer
          src={mapImage}
          alt="배치도"
          focus={mapFocus}
        />
        <div className={styles.legend}>
          <ul className={styles.list}>
            <li>
              <span className={styles['bullet-number']}>1</span>
              <span className={styles['bullet-text']}>
                스노우피크 에버랜드 캠프필드 스토어 <br />
                Snow Peak EVERLAND Campfield Store
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>2</span>
              <span className={styles['bullet-text']}>
                스노우피크 카페&다이닝 <br />
                Snow Peak Cafe&Dining
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>3</span>
              <span className={styles['bullet-text']}>
                캠핑 A/B/C/D camping A/B/C/D
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>4</span>
              <span className={styles['bullet-text']}>
                오토캠핑 Auto-Camping
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>5</span>
              <span className={styles['bullet-text']}>
                텐트 스위트 Tent Suite
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>6</span>
              <span className={styles['bullet-text']}>쥬바코 Jyubako</span>
            </li>
            <li>
              <span className={styles['bullet-number']}>7</span>
              <span className={styles['bullet-text']}>
                체험공간 Experience Zone
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>8</span>
              <span className={styles['bullet-text']}>
                공용시설동 Public Facilities
              </span>
            </li>
            <li>
              <span className={styles['bullet-number']}>9</span>
              <span className={styles['bullet-text']}>마트 Mart</span>
            </li>
          </ul>
          <ul className={styles.list}>
            <li>
              <span className={styles['bullet-icon']}>
                <InformationIcon />
              </span>
              <span className={styles['bullet-text']}>
                인포메이션 Information
              </span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <AshDisposalIcon />
              </span>
              <span className={styles['bullet-text']}>
                재 버리는 곳 Ash Disposal
              </span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <RecycleIcon />
              </span>
              <span className={styles['bullet-text']}>분리수거 Recycle</span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <SinkIcon />
              </span>
              <span className={styles['bullet-text']}>개수대 Sink</span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <ToiletIcon />
              </span>
              <span className={styles['bullet-text']}>공용 화장실 Toilet</span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <ShowerIcon />
              </span>
              <span className={styles['bullet-text']}>공용 샤워실 Shower</span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <SmokingIcon />
              </span>
              <span className={styles['bullet-text']}>흡연구역 Smoking</span>
            </li>
            <li>
              <span className={styles['bullet-icon']}>
                <ParkingIcon />
              </span>
              <span className={styles['bullet-text']}>주차장 Parking</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
