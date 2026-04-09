import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './not-found.module.scss';

const NotFound = () => {
  return (
    <div className={styles.fallback}>
      <h1 className="hide">스노우피크</h1>
      <div className={styles.container}>
        <h2 className={styles.title}>ERROR</h2>
        <p className={styles['sub-title']}>
          죄송합니다. 페이지를 찾을 수 없습니다.
        </p>
        <p className={styles.description}>
          존재하지 않는 주소를 입력하셨거나,
          <br />
          요청하신 페이지의 주소가 변경, 삭제되어 찾을 수 없습니다.
        </p>
        <div className={styles.actions}>
          <Anchor href="/" className={styles.button} block>
            홈으로
          </Anchor>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
