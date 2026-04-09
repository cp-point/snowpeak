import Image from 'next/image';

import { SectionTitle } from '../sectionTitle';
import styles from './NearbyFacilitiesGroup.module.scss';

const nearbyFacilities = [
  {
    href: 'https://www.everland.com/gateway',
    src: '/img/campfield/accommodation/nearby-facility-01-pc.webp',
    label: '에버랜드',
  },
  {
    href: 'https://www.everland.com/caribbeanbay/home/main',
    src: '/img/campfield/accommodation/nearby-facility-02-pc.webp',
    label: '캐리비안베이',
  },
  {
    href: 'https://www.leeumhoam.org/hoam',
    src: '/img/campfield/accommodation/nearby-facility-03-pc.webp',
    label: '호암미술관',
  },
  {
    href: 'https://stm.or.kr/kor/main.html',
    src: '/img/campfield/accommodation/nearby-facility-04-pc.webp',
    label: '삼성화재 모빌리티뮤지엄',
  },
  {
    href: 'https://www.koreanfolk.co.kr/',
    src: '/img/campfield/accommodation/nearby-facility-05-pc.webp',
    label: '한국민속촌',
  },
  {
    href: 'https://gcm.ggcf.kr/',
    src: '/img/campfield/accommodation/nearby-facility-06-pc.webp',
    label: '경기도어린이박물관',
  },
];

export const NearbyFacilitiesGroup = () => {
  return (
    <div>
      <SectionTitle>주변 이용 가능 시설</SectionTitle>
      <ul className={styles['nearby-facilities-list']}>
        {nearbyFacilities.map(item => (
          <li key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              <figure>
                <Image
                  src={item.src}
                  alt={item.label}
                  width={216}
                  height={216}
                />
                <figcaption className={styles.label}>{item.label}</figcaption>
              </figure>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
