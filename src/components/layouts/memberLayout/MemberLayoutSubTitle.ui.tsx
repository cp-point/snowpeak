import clsx from 'clsx';

import styles from './MemberLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type MemberLayoutSubTitleProps = ComponentPropsWithRef<'div'>;

export const MemberLayoutSubTitle = ({
  children,
  className,
}: MemberLayoutSubTitleProps) => {
  const classNames = clsx(styles['sub-title'], className);

  return <div className={classNames}>{children}</div>;
};
