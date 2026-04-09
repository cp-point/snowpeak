import { ReservationItem } from '@/app/(defaultLayout)/campfield/camps/_components/reservationItem';
import { PlusIcon } from '@/components/icons';

import styles from './ReservationList.module.scss';

const ReservationListData = [
  {
    id: '1',
    title:
      '캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A 캠핑 A ',
    desc: '캠핑장 입구 가까이에 위치해 접근성이 뛰어나며 가족 단위 캠핑객에게 적합합니다. 캠핑장 입구 가까이에 위치해 접근성이 뛰어나며 가족 단위 캠핑객에게 적합합니다. 캠핑장 입구 가까이에 위치해 접근성이 뛰어나며 가족 단위 캠핑객에게 적합합니다.',
    href: '#',
    member: { label: '기준 인원', txt: '성인 2명, 아동 1명' },
    withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
    checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
    checkOut: { label: '체크아웃', txt: '11:00' },
    price: { day: '1박', number: 999999, unit: '원' },
    imgs: [
      {
        id: '1',
        src: '/@dummy/img/camp-1-img.webp',
        alt: '배너1',
        href: '/',
      },
      {
        id: '2',
        src: '/@dummy/img/camp-2-img.webp',
        alt: '배너2',
        href: '/',
      },
      {
        id: '3',
        src: '/@dummy/img/camp-3-img.webp',
        alt: '배너3',
        href: '/',
      },
    ],
  },
  {
    id: '2',
    title: '캠핑 B',
    desc: '일출을 감상할 수 있는 동쪽 방향의 객실로 탁 트인 시야를 볼 수 있습니다.',
    href: '#',
    member: { label: '기준 인원', txt: '성인 2명, 아동 1명' },
    withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
    checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
    checkOut: { label: '체크아웃', txt: '11:00' },
    price: { day: '1박', number: 999999, unit: '원' },
    imgs: [
      {
        id: '1',
        src: '/@dummy/img/camp-2-img.webp',
        alt: '배너2',
        href: '/',
      },
    ],
  },
  {
    id: '3',
    title: '캠핑 C',
    desc: '프라이빗한 캠핑 경험을 즐겨보세요.',
    href: '#',
    member: { label: '기준 인원', txt: '성인 2명, 아동 1명' },
    withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
    checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
    checkOut: { label: '체크아웃', txt: '11:00' },
    price: { day: '1박', number: 999999, unit: '원' },
    imgs: [
      {
        id: '1',
        src: '/@dummy/img/camp-3-img.webp',
        alt: '배너3',
        href: '/',
      },
    ],
  },
  {
    id: '4',
    title: '캠핑 D',
    desc: '일출을 감상할 수 있는 동쪽 방향의 객실로 탁 트인 시야를 볼 수 있습니다.',
    href: '#',
    member: { label: '기준 인원', txt: '성인 2명, 아동 1명' },
    withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
    checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
    checkOut: { label: '체크아웃', txt: '11:00' },
    price: { day: '1박', number: 999999, unit: '원' },
    imgs: [
      {
        id: '1',
        src: '/@dummy/img/camp-4-img.webp',
        alt: '배너4',
        href: '/',
      },
    ],
  },
  {
    id: '5',
    title: '캠핑 E',
    desc: '캠핑장 입구 가까이에 위치해 접근성이 뛰어나며 가족 단위 캠핑객에게 적합합니다.',
    href: '#',
    member: { label: '기준 인원', txt: '성인 2명, 아동 1명' },
    withPet: { label: '반려견 동반 가능 여부', txt: '반려견 동반 가능' },
    checkIn: { label: '체크인', txt: '14:00 ~ 17:00' },
    checkOut: { label: '체크아웃', txt: '11:00' },
    price: { day: '1박', number: 999999, unit: '원' },
    imgs: [
      {
        id: '1',
        src: '/@dummy/img/camp-5-img.webp',
        alt: '배너5',
        href: '/',
      },
    ],
  },
];

export const ReservationList = () => {
  return (
    <div className={styles['camps-content-section']}>
      <div className={styles['camps-content-title']}>예약 가능한 사이트</div>
      <div className={styles['camps-list-wrap']}>
        {ReservationListData.map(item => (
          <ReservationItem key={item.id} data={item} />
        ))}
      </div>
      <div className={styles['camps-btn-group']}>
        <button className={styles['btn-more']}>
          <PlusIcon size="1.5rem" />
          <span>더 보기</span>
        </button>
      </div>
    </div>
  );
};
