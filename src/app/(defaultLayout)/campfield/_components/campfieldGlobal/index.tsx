import Image from 'next/image';
import Link from 'next/link';

import styles from './CampfieldGlobal.module.scss';

export const CampfieldGlobal = () => {
  return (
    <div className={styles.campfieldGlobal}>
      <h3 className={styles.title}>Campfield Global</h3>
      <p className={styles.desc}>
        전 세계 캠퍼들이 모이는 캠프필드에서 <br className="visible-mob" />
        특별한 캠핑을 경험해 보세요.
      </p>
      <ul className={styles.list}>
        <li className={styles.item}>
          <Link href="/">
            <Image
              src="/img/campfield/global-01-pc.webp"
              alt="스노우피크 재팬"
              width={680}
              height={300}
            />
            <p className={styles['image-title']}>Snow Peak JAPAN Campfield</p>
          </Link>
        </li>
        <li className={styles.item}>
          <Link href="/">
            <Image
              src="/img/campfield/global-02-pc.webp"
              alt="스노우피크 재팬"
              width={680}
              height={300}
            />
            <p className={styles['image-title']}>Snow Peak USA Campfield</p>
          </Link>
        </li>
      </ul>
    </div>
  );
};
