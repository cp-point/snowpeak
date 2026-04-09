'use client';

import Image from 'next/image';
import Link from 'next/link';

import { FaxIcon, LocationIcon, PhoneIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './DomesticBranch.module.scss';

export const DomesticBranch = () => {
  const isPc = useBreakpoint('pc');
  return (
    <div className={styles.content}>
      <Image
        src="/img/company/company-korea-pc.webp"
        width={isPc ? 1407 : 343}
        height={isPc ? 620 : 152}
        alt="company introduce"
        className={styles.img}
      />
      <div className={styles.inner}>
        <h2 className={styles.title}>
          Snow Peak
          <br /> Korea HQ Lounge
        </h2>
        <div className={styles['desc-wrap']}>
          <div className={styles.text}>
            서울 도심에 자리하고 있는 한국지사 HQ Lounge는 쇼룸과 유저서비스,
            <br />
            오피스가 하나로 어우러진 복합 공간입니다. 1층과 2층의 쇼룸에서는
            <br />
            스노우피크의 다양한 캠핑 기어와 라이프스타일을 직접 체험할 수 있고,
            <br />
            4층 유저서비스과에서는 수리 및 수선을 통해 기어를 오래 사용할 수
            있도록
            <br />
            안내합니다. 스노우피크 코리아는 본사와 가장 가까운 나라에서,
            <br />
            한국의 도심과 자연을 연결하며 브랜드를 전개하고 있습니다.
          </div>
          <div className={styles.info}>
            <div>
              <LocationIcon size="2.4rem" />
              <span>서울특별시 양천구 공항대로 602 (목동 507-17)</span>
            </div>
            <div>
              <PhoneIcon size="2.4rem" />
              <span>02-6203-1254</span>
            </div>
            <div>
              <FaxIcon size="2.4rem" />
              <span>02-6203-1959</span>
            </div>
          </div>
          <Link href="#" className={styles.link}>
            직영점 전체 보기
          </Link>
        </div>
      </div>
    </div>
  );
};
