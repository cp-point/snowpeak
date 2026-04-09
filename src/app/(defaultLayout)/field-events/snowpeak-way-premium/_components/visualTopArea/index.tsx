'use client';

import Image from 'next/image';

import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './VisualTopArea.module.scss';

export const VisualTopArea = () => {
  const isPc = useBreakpoint('pc');

  return (
    <div className={styles['visual-wrap']}>
      <div className={styles['bg-wrap']}>
        <div className={styles['text-wrap']}>
          <div className={styles.logo}>
            <Image
              src={`/img/fieldEvents/premium-logo-pc.webp`}
              alt="스노우피크웨이 프리미엄"
              width={238}
              height={240}
            />
          </div>
          <h4 className={styles.title}>
            {isPc ? (
              <>스노우피크 로열 커스터머를 위한 필드 이벤트</>
            ) : (
              <>
                스노우피크 로열 커스터머를 위한
                <br /> 필드 이벤트
              </>
            )}
          </h4>
          {isPc ? (
            <span className={styles.desc}>
              로열 커스터머를 대상으로 유저와 유저로 교감할 수 있는
              커뮤니케이션을 마련하고
              <br /> 다양한 필드 워크숍을 진행하며 브랜드 팬층을 더 강화하고
              Snow Peak Way 보다
              <br /> 더 많은 협력사들이 참여하여 이벤트를 진행합니다.
              <br /> 개최 지역과 지역 창생을 위한 컨텐츠 기획 및 발신 등
              장기적인 플랜을 제시합니다.
            </span>
          ) : (
            <span className={styles.desc}>
              로열 커스터머를 대상으로 유저와 유저로 교감할 수 있는
              커뮤니케이션을 마련하고 다양한 필드 워크숍을 진행하며 브랜드
              팬층을 더 강화하고 Snow Peak Way 보다 더 많은 협력사들이 참여하여
              이벤트를 진행합니다. 개최 지역과 지역 창생을 위한 컨텐츠 기획 및
              발신 등 장기적인 플랜을 제시합니다.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
