import Image from 'next/image';
import Link from 'next/link';

import styles from './SnowpeakGoBanner.module.scss';

export const SnowpeakGoBanner = () => {
  return (
    <Link href="#" className={styles['snowpeak-go-banner']}>
      <Image
        width={1400}
        height={140}
        src="/img/campfield/cafe-dining-banner.webp"
        alt="Snowpeak Cafe & Dining Banner"
        sizes="(max-width: 1200px) 100vw, 1400px"
      />
    </Link>
  );
};
