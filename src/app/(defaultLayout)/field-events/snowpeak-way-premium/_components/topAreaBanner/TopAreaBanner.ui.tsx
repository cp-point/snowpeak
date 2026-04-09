import clsx from 'clsx';
import Image from 'next/image';

import styles from './TopAreaBanner.module.scss';

import type { ComponentPropsWithRef } from 'react';

type ImageProps = Pick<
  ComponentPropsWithRef<typeof Image>,
  'src' | 'alt' | 'width' | 'height'
>;

type TopAreaBannerProps = ComponentPropsWithRef<'div'> & ImageProps;

export const TopAreaBanner = ({
  src,
  alt,
  width,
  height,
  className,
  ...rest
}: TopAreaBannerProps) => {
  const classNames = clsx(styles.banner, className);

  return (
    <div className={classNames} {...rest}>
      <Image priority src={src} alt={alt} width={width} height={height} />
    </div>
  );
};
