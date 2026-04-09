'use client';

import { useRef } from 'react';
import Image from 'next/image';

import useTextMotion from '@/libs/hooks/useTextMotion';

import styles from './CeoMessageContent.module.scss';

export const CeoMessageContent = () => {
  const textRef1 = useRef<HTMLDivElement>(null);
  const textRef2 = useRef<HTMLDivElement>(null);

  const textMotionItems = [textRef1, textRef2];
  useTextMotion({
    items: textMotionItems,
  });

  return (
    <div className={styles.container}>
      <div>
        <div className={`${styles['visual-group']} ${styles.first}`}>
          <div className={styles['text-area']} ref={textRef1}>
            <div>
              <p className={styles.text}>
                “<br />
                캠핑과 디자인의 힘으로
                <br />
                우리의 미래를 더 나은 방향으로
              </p>
              <div className={styles.sign}>
                <Image
                  src="/img/company/ceo/ceo-sign1-pc.webp"
                  alt="야마이 토오루 서명"
                  width={428}
                  height={94}
                />
              </div>
            </div>
            <div className={styles['name-wrap']}>
              <p>대표이사 회장</p>
              <p className={styles.name}>야마이 토오루</p>
            </div>
          </div>
          <div className={styles['image-area']}>
            <figure className={styles.figure}>
              <Image
                src="/img/company/ceo/ceo-visual1-pc.webp"
                alt="야마이 토오루 대표이사 회장"
                width={1187}
                height={880}
              />
            </figure>
          </div>
        </div>
        <div className={styles['text-group']}>
          <div className={styles['message-wrap']}>
            <p className={styles.message}>
              스노우피크는 자연의 소중함을 오감으로 느끼는 ‘지구인’을 늘려가는
              일을 사명으로 삼고 있습니다. 이를 위해 꼭 필요한 것이 ‘캠핑’이라는
              멋진 경험입니다.
              <br />
              <br />
              스노우피크가 믿는 캠프의 힘은 단순한 야외 활동을 넘어 현대의
              다양한 문제를 해결할 수 있습니다. 예를 들어 가족이나 지역, 기업 내
              문제들입니다. 텐트를 치고 불을 피우며 누군가와 함께 쉼터를 만드는
              시간은 인간 본연의 활동이자 자연스레 마음을 나누는 과정입니다.
              그렇게 자연 속에서 친밀한 시간을 보내는 동안 서로에 대한 이해는
              깊어지고, 서로 다른 언어와 국경도 장벽이 되지 않습니다.
              <br />
              <br />
              지구의 미래를 생각하면 로컬의 가치도 빼놓을 수 없습니다. 각
              지역에는 그곳만의 역사와 문화, 자연환경이 있고, 우리들에겐 발 디딘
              땅에 대한 애정이 있습니다. 저 또한 니가타현의 츠바메산조에서 나고
              자라 고장에 대한 강한 애정을 가지고 있습니다. 각자의 땅과 고장에
              대한 애정들을 연결하는 일은 진정으로 지구의 미래에 필요한 과정이
              될 것입니다.
            </p>
            <p className={styles.message}>
              이 행성에서 가장 아름다운 것은 자연입니다. 스노우피크는 그 자연의
              아름다움에 어울리는, 시간의 흐름을 견디는 디자인을 추구합니다.
              <br />
              수천년이 넘도록 꽃과 새, 계절의 변화 등을 사랑해온 역사에서 영감을
              받아 캠핑을 위한 디자인에도 그 정신을 담아내고 있습니다. <br />
              <br />
              디지털 기술은 앞으로도 빠르게 발전하겠지만, 그 속도를 따라가야
              하는 우리 현대인에게는 점점 더 진짜 경험, 현실에서의 진정성 있는
              체험이 필요할 것입니다.
              <br />
              자연 속에서 캠프의 힘을 믿고 사람과 사람을 연결하며 지구의 미래를
              한 걸음씩 변화시키는 일. 그 연결의 시작점을 만드는 일.
              스노우피크가 존재하는 이유입니다.
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className={`${styles['visual-group']} ${styles.second}`}>
          <div className={styles['text-area']} ref={textRef2}>
            <div>
              <p className={styles.text}>
                “<br />
                캠퍼 한 명의 인간성 회복이
                <br />
                지구의 내일로 이어집니다.
              </p>
              <div className={styles.sign}>
                <Image
                  src="/img/company/ceo/ceo-sign2-pc.webp"
                  alt="김남형 대표 서명"
                  width={284}
                  height={228}
                />
              </div>
            </div>
            <div className={styles['name-wrap']}>
              <p>스노우피크 코리아</p>
              <p className={styles.name}>
                대표<strong> 김남형</strong>
              </p>
            </div>
          </div>
          <div className={styles['image-area']}>
            <figure className={styles.figure}>
              <Image
                src="/img/company/ceo/ceo-visual2-pc.webp"
                alt="김남형 대표"
                width={1187}
                height={880}
              />
            </figure>
          </div>
        </div>
        <div className={styles['text-group']}>
          <div className={styles['message-wrap']}>
            <p className={styles.message}>
              스노우피크가 믿는 ‘인간성의 회복’은 우리가 살아가는 지구와 깊게
              연결된 사명입니다. 현대 사회는 기술이 발전하고 도시가 팽창하면서
              물질적으로는 더 풍요롭고 편리해졌지만, 그 속의 우리는 점점 지치고
              고립되어가고 있습니다. 이런 시대일수록 자연 속에서의 인간성 회복,
              그로 인한 연결은 중요한 가치가 되어가고 있습니다.
              <br />
              <br />
              숭고한 자연 속 캠핑을 통해 사계절을 느끼고, 가족, 친구들과의
              소중한 추억을 쌓고나면 조금씩 인간성이 회복됨을 느낍니다. 한 명의
              캠퍼가 인간성을 회복하게 되면 그의 가족 구성원의 인간성이 회복되고
              나아가 사회 공동체와 국가, 그리고 이 행성의 모든 사람들이 회복되는
              ‘회복의 연결’. 스노우피크는 이 연결의 힘을 믿으며 한 명의 캠퍼가
              지구의 미래를 바꿀 수 있다는 믿음을 가지고 있습니다. 계절의 변화를
              느끼고, 자연의 순리를 존중하며, 다음 세대가 살아갈 행성을 생각하는
              삶. 우리가 캠핑을 통해 전하고 싶은 메시지입니다.
            </p>
            <p className={styles.message}>
              스노우피크의 브랜드 철학 ‘The Snow Peak Way’는 <br />
              다음 한 문장으로 마무리됩니다.
              <br /> “우리는 지구상의 모든 것에 좋은 영향을 미칠 것입니다.”
              <br />
              스노우피크의 모든 스태프는 매일매일 의미 있는 변화를 이어가며,{' '}
              <br />
              오늘도 이 사명을 실현해 나가고 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
