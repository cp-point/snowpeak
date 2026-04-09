import Image from 'next/image';

import styles from './HistoryContent.module.scss';

export const HistoryContent = () => {
  return (
    <div>
      <div className={styles['hero-area']}>
        <div>
          <Image
            src="/img/company/history/history1-pc.webp"
            alt="연혁 이미지"
            width={1920}
            height={1080}
          />
        </div>
      </div>
      <div className={styles['history-area']}>
        <div className={styles.inner}>
          <div>
            <div className={styles['history-title']}>History</div>
            <p className={styles['history-headline']}>
              자연과 사람, 사람과 사람을 잇는
              <br />
              스노우피크가 걸어온 길
            </p>
          </div>
          <div className={styles['history-image']}>
            <Image
              src="/img/company/history/history2-pc.webp"
              alt="연혁 이미지"
              width={700}
              height={800}
            />
          </div>
          <div className={styles['history-text']}>
            <p>
              니가타 츠바메산조(燕三条). 세계적으로 유명한 제조업의 중심지인 이
              곳에서 스노우피크는 탄생했습니다. 츠바메산조 역에서 차를 몰아
              풍요로운 자연 속에 도착하면 5만 평의 본사 부지와 캠프필드가
              펼쳐집니다. 여기 직원들은 자연에 둘러싸여 어디에서도 볼 수 없었던
              유일무이한 제품들을 계속 만들어내고 있습니다.
              <br />
              <br />
              스노우피크의 역사는 1958년, 창업자 야마이 유키오가 철물 도매상을
              시작한 데서 출발합니다. 타니가와다케산을 너무나도 사랑했던
              유키오는 당시의 등산 용품에 만족하지 못하고 ‘정말 가지고 싶은
              제품을 스스로 만들자’고 결심합니다. 그는 츠바메산조의 뛰어난
              장인들의 금속 가공 기술을 활용해 가설과 검증을 철저하게 반복하며
              고품질의 등산 용품을 개발했고, 이는 곧 산을 사랑하는 이들의 주목을
              받기 시작했습니다.
            </p>
            <p className={styles['history-text-2']}>
              스노우피크가 또 한 번의 도약을 하게 된 계기는 1986년, 창업자
              야마다 유키오의 아들이자 현재 회장인 야마이 토오루의 입사였습니다.
              그는 캠핑을 ‘젊은이들의 모험’이 아닌 ‘가족과의 소중한 시간’으로
              재정의하며 캠핑을 아웃도어 라이프스타일로 한 단계 끌어올렸습니다.
              <br />
              아버지로부터 물려받은 ‘진정으로 원하는 것을 스스로 만든다’는
              신념은 츠바메산조의 장인 정신을 바탕으로 고급스럽고 정교한 캠핑
              기어를 만들어냈습니다. 초강력 텐트 고정 펙 ‘솔리드 스테이크’,
              자연을 훼손하지 않는 ‘화로대’ 등 지금은 캠핑 씬에서 고유 명사로
              쓰이는 혁신적인 기어를 만들어내며 일본 전역에 오토캠핑 열풍을
              일으켰습니다.
              <br />
              <br />
              스노우피크의 캠핑은 ‘인간성 회복’이라는 사명을 품고서 사람과 사람,
              자연과 자연을 연결합니다. 풍요로운 자연 속에서 소중한 이들과
              시간을 보내는 것으로 인간다움을 되찾는 것. 스노우피크는 그 기쁨을
              아는 사람을 한 명이라도 더 늘리기 위해 의(衣), 식(食), 주(住),
              동(動), 유(遊) — 즉, 삶의 모든 영역에서 지구 상의 모든 이들이 삶의
              가치(Life Value)를 높이고 있습니다.
            </p>
          </div>
        </div>
      </div>

      <div className={styles['fixed-container']}>
        <div className={styles['fixed-image']}></div>
        <div className={styles['fixed-text']}>
          <p>
            스노우피크의 정신인
            <br />
            The Snow Peak Way의 마지막 문장입니다.
          </p>
          <p className={styles['fixed-title']}>
            우리는 지구상의 모든 것에 좋은 영향을 줄 것입니다.
          </p>
          <p>
            이 정신을 진심으로 실현했다고 말할 수 있는 그날까지,
            <br />
            스노우피크는 계속해서 걸어가겠습니다.
          </p>
        </div>
      </div>

      <div className={styles['timeline-area']}>
        <div className={styles.inner}>
          <div className={styles['timeline-title']}>Timeline</div>
          <div className={styles.timeline}>
            <div className={styles.item}>
              <div className={styles.cont}>
                스노우피크 에버랜드 캠프필드 그랜드 오픈
              </div>
              <div className={styles.year}>2025</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                스노우피크 에버랜드 캠프필드 1차 오픈
                <br />
                일본, 랜드네스트 시리즈(Landnest Series), 사요(Sayo) 굿 디자인상
                수상 강원관광재단 관광 활성화 업무 협약 체결
              </div>
              <div className={styles.year}>2023</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                김남형 대표이사 Snow Peak Inc. 외국인 최초 등기 임원 선임
                <br />
                비즈니스 솔루션 개설
              </div>
              <div className={styles.year}>2022</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                스노우피크 랜드스테이션 하남 오픈 <br />
                일본, 화로대 굿 디자인 ・ 롱 라이프 디자인상 수상 <br />
                서울YMCA, 서울시립청소년이동쉼터 업무 교류 협약
              </div>
              <div className={styles.year}>2021</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                언택트 캠핑 HOME & CAMP Campaign 진행 <br />
                ㈜트리플래닛 숲 조성 및 지역 사회 공헌 파트너십 체결
              </div>
              <div className={styles.year}>2020</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                김남형 대표이사 아시아 본부장 겸임 <br />
                일본, 본사 내 스노우피크 뮤지엄 개설 <br />
                미국, Snow Peak USA, Inc. 설립
              </div>
              <div className={styles.year}>2019</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                일본, 스노우피크 도쿄 HQ3 설립
                <br />
                스노우피크 시흥 프리미엄 아울렛 직영점 오픈
                <br />
                제1회 스노우피크 웨이 프리미엄 개최
              </div>
              <div className={styles.year}>2018</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>일본, 오퍼레이션 코어 HQ2 설립</div>
              <div className={styles.year}>2017</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>스노우피크 판교 직영점 오픈</div>
              <div className={styles.year}>2016</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>동경 증권거래소 1부 시장 지정</div>
              <div className={styles.year}>2015</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                스노우피크 코리아 김남형 대표이사 취임 <br />
                대만, 스노우피크 지사 개설
              </div>
              <div className={styles.year}>2013</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                스노우피크 목동 직영점 오픈 <br />
                제1회 스타터 캠프 이벤트 개최 <br />
                제1회 니가타 HQ 캠핑 투어 이벤트 개최
              </div>
              <div className={styles.year}>2012</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                한국 법인 Snow Peak Korea, Inc. 설립
                <br /> 제1회 설봉제 개최
              </div>
              <div className={styles.year}>2008</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                일본, 제1회 스노우피크 웨이 개최
              </div>
              <div className={styles.year}>1998</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                창업자 야마이 유키오 별세 <br />
                야마이 토오루 사장 취임
              </div>
              <div className={styles.year}>1992</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                ‘멀티 스탠드’ 출시 <br />
                시스템 디자인 컨셉의 오토캠핑 장비 개발 본격화
              </div>
              <div className={styles.year}>1987</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>야마이 토오루 입사</div>
              <div className={styles.year}>1986</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>스노우피크 상표 등록</div>
              <div className={styles.year}>1963</div>
            </div>
            <div className={styles.item}>
              <div className={styles.cont}>
                창업자 야마이 유키오가 철물 도매상으로 야마이 유키오 상점 오픈
              </div>
              <div className={styles.year}>1958</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
