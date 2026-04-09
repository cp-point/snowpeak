import clsx from 'clsx';

import styles from './MypageContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MypageContentHeaderHeadingProps = ComponentPropsWithRef<'div'>;

export const MypageContentHeaderHeading = ({
  className,
  children,
  ...rest
}: MypageContentHeaderHeadingProps) => {
  const classNames = clsx(styles.heading, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
