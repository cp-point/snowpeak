import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './page.module.scss';

const SubmittedFeedback = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>이미 참여하신 설문입니다.</h2>
      <p className={styles.description}>참여해 주셔서 감사합니다.</p>

      <Anchor block href="/" className={styles.link}>
        홈으로
      </Anchor>
    </div>
  );
};

export default SubmittedFeedback;
