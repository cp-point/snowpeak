import { SectionTitle } from '../sectionTitle';
import styles from './ConvenienceGroup.module.scss';

export const ConvenienceGroup = () => {
  return (
    <div>
      <SectionTitle>편의 시설</SectionTitle>
      <dl className={styles['convenience-list']}>
        <div className={styles['convenience-item']}>
          <dt className={styles.label}>· 외부 기어 │</dt>
          <dd>
            체어 2개, 멀티펑션 or 가든벤치, 화로, 머그 2개, 랙소토, IGT 슬림,
            홈앤캠프랜턴
          </dd>
        </div>
        <div className={styles['convenience-item']}>
          <dt className={styles.label}>· 내부 기어 │</dt>
          <dd>
            머그 2개, 시에라컵 2개, 랙소토, IGT 슬림, 홈앤캠프랜턴, 쉘프컨테이너
          </dd>
        </div>
      </dl>
    </div>
  );
};
