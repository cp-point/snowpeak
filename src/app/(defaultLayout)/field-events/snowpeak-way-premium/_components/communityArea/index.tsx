'use client';

import { FieldCommunitySlider } from '@/features/fieldEvents/fieldCommunitySlider';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './CommunityArea.module.scss';

const productsData = [
  {
    id: '1',
    imgSrc: '/img/fieldEvents/way-img01-premium-pc.webp',
    name: '스노우피크웨이 이미지 1',
  },
  {
    id: '2',
    imgSrc: '/img/fieldEvents/way-img02-premium-pc.webp',
    name: '스노우피크웨이 이미지 2',
  },
  {
    id: '3',
    imgSrc: '/img/fieldEvents/way-img03-premium-pc.webp',
    name: '스노우피크웨이 이미지 3',
  },
];

export const CommunityArea = () => {
  const isPc = useBreakpoint('pc');
  return (
    <div className={styles['commnunity-area']}>
      <div className={styles.inner}>
        <span className={styles.head}>
          <span className={styles.title}>
            자연 그리고 사람을 만나며 인간성을 회복한다.
          </span>
        </span>
        <FieldCommunitySlider products={productsData} />
        {isPc ? (
          <div className={styles.bottom}>
            <span className={styles['bottom-title']}>
              스태프와 유저가 캠퍼로서 만나 함께 만들어가는 커뮤니티
            </span>
            <span className={styles['bottom-desc']}>
              Snow Peak Way는 1998년부터 유저와 함께 이어오고 있는 스노우피크
              고유의 이벤트입니다.
              <br /> 스태프와 유저가 필드에서 캠퍼와 캠퍼로 만나 자연에서
              연결되는 경험을 할 수 있습니다.
              <br /> 스노우피크는 더 많은 자연에서의 만남을 통해 많은 이들에게
              좋은 영향을 줄 것입니다.
            </span>
            <span className={styles['bottom-desc']}>
              스노우피크코리아는 2009년을 시작으로 지금까지 41번의 SPW를
              마쳤으며
              <br />
              로열 커스터머*를 위한 Snow Peak Way Premium을 별도로 진행하고
              있습니다.
            </span>
            <span className={styles['bottom-desc']}>
              *누적 금액 1,000만 원, 3,000만 원 이상 구매한 Black · Sapphire
              고객
            </span>
          </div>
        ) : (
          <div className={styles.bottom}>
            <span className={styles['bottom-title']}>
              스태프와 유저가 캠퍼로서 만나 함께 만들어가는 커뮤니티
            </span>
            <span className={styles['bottom-desc']}>
              Snow Peak Way는 1998년부터 유저와 함께 이어오고 있는 스노우피크
              고유의 이벤트입니다. 스태프와 유저가 필드에서 캠퍼와 캠퍼로 만나
              자연에서 연결되는 경험을 할 수 있습니다. 스노우피크는 더 많은
              자연에서의 만남을 통해 많은 이들에게 좋은 영향을 줄 것입니다.
            </span>
            <span className={styles['bottom-desc']}>
              스노우피크코리아는 2009년을 시작으로 지금까지 41번의 SPW를
              마쳤으며 로열 커스터머*를 위한 Snow Peak Way Premium을 별도로
              진행하고 있습니다.
            </span>
            <span className={styles['bottom-desc']}>
              *누적 금액 1,000만 원, 3,000만 원 이상 구매한 Black · Sapphire
              고객
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
