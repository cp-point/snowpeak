import { CompleteLayoutBottom } from '@/features/mypage/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutHeading } from '@/features/mypage/completeLayout/CompleteLayoutHeading.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './page.module.scss';

const MemberCheckoutComplete = () => {
  return (
    <div className={styles['content-wrap']}>
      <CompleteLayoutHeading className={styles.title}>
        회원 탈퇴가 완료되었습니다.
      </CompleteLayoutHeading>
      <p className={styles.desc}>
        그동안 스노우피크코리아를 이용해 주셔서 감사합니다.
      </p>
      <CompleteLayoutBottom>
        <Anchor size="large" href="/" className={styles['bottom-anchor']}>
          확인
        </Anchor>
      </CompleteLayoutBottom>
    </div>
  );
};

export default MemberCheckoutComplete;
