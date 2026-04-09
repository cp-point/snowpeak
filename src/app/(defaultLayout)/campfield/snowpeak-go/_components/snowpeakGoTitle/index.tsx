import styles from './SnowpeakGoTitle.module.scss';

export const SnowpeakGoTitle = () => {
  return (
    <dl className={styles.title}>
      <dt className={styles['title-main']}>GO Nature, We Connect</dt>
      <dd className={styles['title-sub']}>
        Snow Peak GO는 계절과 지역에 따른 아웃도어 프로그램을 통해 일상의
        긍정적인 에너지를 제공하며 자연과 연결됩니다.
      </dd>
    </dl>
  );
};
