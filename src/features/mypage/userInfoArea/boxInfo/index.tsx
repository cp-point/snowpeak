import clsx from 'clsx';
import Image from 'next/image';

import styles from './boxInfo.module.scss';

import type { ComponentPropsWithRef } from 'react';

const Title = ({ children, ...rest }: ComponentPropsWithRef<'span'>) => {
  return (
    <span className={styles.title} {...rest}>
      {children}
    </span>
  );
};

const Description = ({ children, ...rest }: ComponentPropsWithRef<'span'>) => {
  return (
    <span className={styles.description} {...rest}>
      {children}
    </span>
  );
};

const Block = ({ children, ...rest }: ComponentPropsWithRef<'div'>) => {
  return (
    <div className={styles.block} {...rest}>
      <div>{children}</div>
    </div>
  );
};

const Dummy = ({
  src,
  alt,
  children,
  className,
  ...rest
}: {
  src: string;
  alt: string;
} & ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles['img-wrapper'], className);
  return (
    <div className={styles.dummy} {...rest}>
      <div className={classNames}>
        <Image
          className={styles.img}
          fill
          sizes="(max-width: 768px) 100vw, 136px"
          src={src}
          alt={alt}
        />
      </div>
      <span className={styles.caption}>{children}</span>
    </div>
  );
};

export type BoxInfoProps = {
  theme?: 'light' | 'dark'; // 기본값은 light로
} & ComponentPropsWithRef<'div'>;

export const BoxInfo = ({
  children,
  theme = 'light',
  ...rest
}: BoxInfoProps) => {
  const classNames = clsx(
    styles['box-info'],
    theme === 'dark' && styles.dark,
    theme === 'light' && styles.light,
  );

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};

BoxInfo.Title = Title;
BoxInfo.Description = Description;
BoxInfo.Block = Block;
BoxInfo.Dummy = Dummy;
