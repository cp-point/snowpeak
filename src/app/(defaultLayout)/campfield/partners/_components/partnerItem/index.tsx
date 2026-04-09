import React from 'react';
import clsx from 'clsx';
import Link from 'next/link';

import { FamousIcon, LocationIcon } from '@/components/icons';

import styles from './PartnerItem.module.scss';

export interface PartnerItemData {
  id: string;
  title: string;
  src: string;
  desc: string;
  location: string;
  certification: boolean;
  href: string;
}

export const PartnerItem = ({
  data,
  className,
  ...rest
}: {
  data: PartnerItemData;
  className?: string;
}) => {
  return (
    <div className={clsx(styles['partner-item'], className)} {...rest}>
      <Link href={data.href}>
        <figure
          className={styles['partner-img']}
          style={{
            backgroundImage: `url(${data.src})`,
          }}
        ></figure>
      </Link>
      <div className={styles['partner-info']}>
        <div className={styles.info}>
          <div className={styles.title}>
            {data.certification && (
              <FamousIcon size="2.4rem" className={styles.icon} />
            )}

            <div className={styles.txt}>
              <Link href={data.href}>{data.title}</Link>
            </div>
          </div>
          <div className={styles.desc}>{data.desc}</div>
        </div>
        <div className={styles.location}>
          <LocationIcon size="2.4rem" />
          <span>{data.location}</span>
        </div>
      </div>
    </div>
  );
};
