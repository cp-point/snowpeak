import clsx from 'clsx';

import styles from './MemberLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type MemberLayoutActionBoxProps = ComponentPropsWithRef<'div'>;

export const MemberLayoutActionBox = ({
  children,
  className,
}: MemberLayoutActionBoxProps) => {
  const classNames = clsx(styles['action-box'], className);

  return <div className={classNames}>{children}</div>;
};
