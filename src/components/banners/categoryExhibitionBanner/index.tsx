import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';

import styles from './CategoryExhibitionBanner.module.scss';

import type { LinkProps } from 'next/link';
import type { Route } from 'next/types';

export interface CategoryExhibitionBannerProps extends Omit<LinkProps, 'href'> {
  src: string;
  alt: string;
  href?: Route;
  className?: string;
}

export const CategoryExhibitionBanner = ({
  src,
  alt,
  href = '',
  className,
  ...rest
}: CategoryExhibitionBannerProps) => {
  const classNames = clsx(styles['category-exhibition-banner'], className);

  return (
    <Link className={classNames} href={href} {...rest}>
      <Image
        className={styles.img}
        width={1600}
        height={160}
        sizes="(max-width: 1200px) 100vw, 1600px"
        src={src}
        alt={alt}
      />
    </Link>
  );
};
