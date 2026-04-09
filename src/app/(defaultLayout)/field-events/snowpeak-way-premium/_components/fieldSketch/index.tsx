import { FieldEventsSlider } from '@/features/fieldEvents/fieldEventsSlider';

import styles from './FieldSketch.module.scss';

const productsData = [
  {
    id: '1',
    name: '예쁜가족분들이 찾아와 주셔서 즐거운 하루를 같이 하였습니다. 필드이벤트 후기 노출 영역 최대 2줄',
    href: '#',
    imgSrc: '/@dummy/img/field-events-sketch.jpg',
  },
  {
    id: '2',
    name: '예쁜가족분들이 찾아와 주셔서 즐거운 하루를 같이 하였습니다. 필드이벤트 후기 노출 영역 최대 2줄',
    href: '#',
    imgSrc: '/@dummy/img/field-events-sketch.jpg',
  },
  {
    id: '3',
    name: '예쁜가족분들이 찾아와 주셔서 즐거운 하루를 같이 하였습니다. 필드이벤트 후기 노출 영역 최대 2줄',
    href: '#',
    imgSrc: '/@dummy/img/field-events-sketch.jpg',
  },
  {
    id: '4',
    name: '예쁜가족분들이 찾아와 주셔서 즐거운 하루를 같이 하였습니다. 필드이벤트 후기 노출 영역 최대 2줄',
    href: '#',
    imgSrc: '/@dummy/img/field-events-sketch.jpg',
  },
  {
    id: '5',
    name: '예쁜가족분들이 찾아와 주셔서 즐거운 하루를 같이 하였습니다. 필드이벤트 후기 노출 영역 최대 2줄',
    href: '#',
    imgSrc: '/@dummy/img/field-events-sketch.jpg',
  },
];

export const FieldSketch = () => {
  return (
    <div className={styles['field-sketch']}>
      <div className={styles.inner}>
        <span className={styles.head}>
          <span className={styles.title}>필드 스케치</span>
          <span className={styles.desc}>
            지난 스노우피크 웨이 프리미엄을 함께한 스태프 후기
          </span>
        </span>
        <FieldEventsSlider products={productsData} />
      </div>
    </div>
  );
};
