import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './page.module.scss';

const FindIdCompletePage = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>유저 서비스 접수 완료</h2>
      <p className={styles.description}>
        접수 내용을 확인하여 이후 진행 방법에 대한 안내를 드릴 예정입니다.
        <br />
        또한 접수 이후 14일이 경과된 접수 건은 자동 종료됩니다.
        <br />
        <br />
        안내에 따라 이후 절차를 순차적으로 진행해주시길 바라며,
        <br />
        발송 요청을 받으신 경우 아래 주소로 제품을 발송해 주세요.
      </p>
      <div className={styles['contact-info']}>
        <ul className={styles['info-list']}>
          <li>
            <div className={styles['info-label']}>제품 보내실 곳</div>
            <div className={styles['info-value']}>
              서울시 양천구 공항대로 602
              <br />
              스노우피크 코리아 4층 유저 서비스
            </div>
          </li>
          <li>
            <div className={styles['info-label']}>전화번호</div>
            <div className={styles['info-value']}>02-6203-1266</div>
          </li>
        </ul>
      </div>

      <Anchor
        size="large"
        block
        href="/mypage/customer-service/as"
        className={styles.link}
      >
        나의 접수 현황 보러가기
      </Anchor>
    </div>
  );
};

export default FindIdCompletePage;
