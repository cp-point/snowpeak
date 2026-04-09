import { Button } from '@/components/buttons/button';

import styles from './RenewalEvent.module.scss';

export const RenewalEvent = () => {
  return (
    <div className={styles.container}>
      <div className={styles['top-area']}>
        <p className={styles.label}>RENEWAL EVENT</p>
        <h3 className={styles.title}>
          리뉴얼 기념
          <br />
          감사 이벤트
        </h3>
        <p className={styles.desc}>
          감사한 마음을 담아 특별한 혜택을 준비했습니다.
          <br />
          새롭게 단장한 온라인 스토어에서 일주일간 출석하고 SPpt 혜택을
          챙겨보세요.
        </p>
      </div>
      {/**
       * 비활성화 상태 - is-disabled
       * 현재 날짜 - is-current
       * 출석 체크 완료 - is-checked
       *   */}
      <div className={styles.calendar}>
        <div className={styles['calendar-header']}>
          <p className={styles.month}>2025. 07</p>
          <div className={styles.accumulated}>누적 출석일 : 0일</div>
        </div>
        <ul className={styles['day-list']}>
          <li className={`${styles['day-item']} ${styles['is-disabled']}`}>
            <div className={styles.day}>월</div>
            <div className={styles['day-num']}>
              <span>7</span>
            </div>
          </li>
          <li
            className={`${styles['day-item']} ${styles['is-disabled']} ${styles['is-checked']}`}
          >
            <div className={styles.day}>화</div>
            <div className={styles['day-num']}>
              <span>8</span>
            </div>
          </li>
          <li className={`${styles['day-item']} ${styles['is-disabled']}`}>
            <div className={styles.day}>수</div>
            <div className={styles['day-num']}>
              <span>9</span>
            </div>
          </li>
          <li className={`${styles['day-item']} ${styles['is-current']}`}>
            <div className={styles.day}>목</div>
            <div className={styles['day-num']}>
              <span>10</span>
            </div>
          </li>
          <li className={styles['day-item']}>
            <div className={styles.day}>금</div>
            <div className={styles['day-num']}>
              <span>11</span>
            </div>
          </li>
          <li className={styles['day-item']}>
            <div className={styles.day}>토</div>
            <div className={styles['day-num']}>
              <span>12</span>
            </div>
          </li>
          <li className={styles['day-item']}>
            <div className={styles.day}>일</div>
            <div className={styles['day-num']}>
              <span>13</span>
            </div>
          </li>
        </ul>
      </div>
      <div className={styles['bottom-area']}>
        <div className={styles['event-info-title']}>참여안내</div>
        <dl className={styles['event-info']}>
          <div>
            <dt>기 간</dt>
            <dd>2025.07.07 ~ 2025. 07.13</dd>
          </div>
          <div className={styles['event-info-item']}>
            <dt>대 상</dt>
            <dd>스노우피크코리아 회원</dd>
          </div>
          <div>
            <dt>증정</dt>
            <dd>1회 출석 시 1,000 SPpt 지급</dd>
          </div>
        </dl>
        <Button block variant="outline" className={styles['check-btn']}>
          출석체크
        </Button>
        <div className={styles.notice}>
          <p className={styles['notice-title']}>
            이벤트 유의사항을 꼭 확인해 주세요.
          </p>
          <ul className={styles['notice-list']}>
            <li>- 본 이벤트는 본인 인증된 ID로만 참여가 가능합니다.</li>
            <li>- 출석체크는 ID당 1일 1회 가능합니다.</li>
            <li>
              - 부정한 방법으로 이벤트 참여 시, 혜택 지급이 제한될 수 있습니다.
            </li>
            <li>
              - 본 이벤트는 당사 사정에 의해 사전 고지 없이 변동 또는 종료될 수
              있습니다.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
