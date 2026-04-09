import Link from 'next/link';

import { LongArrow } from '@/components/icons';

import styles from './PartnerBanner.module.scss';

export const PartnerBanner = () => {
  return (
    <Link
      href="#"
      className={styles['banner-wrap']}
      style={{
        backgroundImage: `url(/img/campfield/partner-banner.webp)`,
      }}
    >
      <span>캠핑장 제휴 문의</span>
      <LongArrow size="4.2rem" />
    </Link>
  );
};
