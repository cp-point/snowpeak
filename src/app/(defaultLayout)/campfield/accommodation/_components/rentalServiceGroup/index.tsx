import Image from 'next/image';

import { SectionTitle } from '../sectionTitle';
import styles from './RentalServiceGroup.module.scss';

const rentalItems = [
  {
    src: '/img/campfield/accommodation/rental-01-pc.webp',
    label: '어메니티돔M',
    price: '1개 &nbsp;|&nbsp; 50,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-02-pc.webp',
    label: '캠핑매트2.5w',
    price: '1개 &nbsp;|&nbsp; 25,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-03-pc.webp',
    label: '폴딩토치(R)',
    price: '1개 &nbsp;|&nbsp; 10,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-04-pc.webp',
    label: 'TAKIBI 세트',
    price: '구성품 각 1개씩 &nbsp;|&nbsp; 36,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-05-pc.webp',
    label: '모닥불 & BBQ 세트',
    price: '구성품 각 1개씩 &nbsp;|&nbsp; 52,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-06-pc.webp',
    label: '플랫버너',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },

  {
    src: '/img/campfield/accommodation/rental-07-pc.webp',
    label: '파일드라이버',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-08-pc.webp',
    label: '호즈키 모리',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-09-pc.webp',
    label: '원액션테이블',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-10-pc.webp',
    label: '원액션로우테이블',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-11-pc.webp',
    label: 'FD체어RD',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
  {
    src: '/img/campfield/accommodation/rental-12-pc.webp',
    label: '로우체어30',
    price: '1개 &nbsp;|&nbsp; 15,000원',
  },
];

export const RentalServiceGroup = () => {
  return (
    <div>
      <SectionTitle>렌탈 서비스</SectionTitle>
      <div>
        <p className={styles.desc}>
          잊고 온 장비가 있거나, 사용하고 싶은 스노우피크 제품이 있다면 렌탈
          서비스를 이용해 보세요.
          <br />
          현장에서 캠핑장 관계자를 통해 쉽게 렌탈이 가능합니다.
        </p>
        <ul className={styles['rental-list']}>
          {rentalItems.map(item => (
            <li key={item.label} className={styles.item}>
              <article>
                <figure className={styles.figure}>
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={432}
                    height={432}
                  />
                  <figcaption className={styles.label}>{item.label}</figcaption>
                </figure>
                <p
                  className={styles.price}
                  dangerouslySetInnerHTML={{ __html: item.price }}
                />
              </article>
            </li>
          ))}
        </ul>
        <div className={styles.note}>
          <div>유의사항</div>
          <ul className={styles['note-list']}>
            <li className={styles['note-item']}>
              1박 2일 기준 렌탈 요금으로, 가격은 모두 세금 포함입니다.
            </li>
            <li className={styles['note-item']}>
              수량이 한정되어 있기 때문에, 현장에서 선착순으로 대여가
              진행됩니다.
            </li>
            <li className={styles['note-item']}>
              신규 유저에게는 스노우피크 텐트 및 장비를 풀옵션으로 사용할 수
              있는 ‘텐트 스위트’ 예약을 추천드립니다.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
