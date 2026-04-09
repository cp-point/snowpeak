import clsx from 'clsx';

import styles from './MemberLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type MemberLayoutResultBoxProps = ComponentPropsWithRef<'div'>;

export const MemberLayoutResultBox = ({
  children,
  className,
}: MemberLayoutResultBoxProps) => {
  const classNames = clsx(styles['result-box'], className);

  return <div className={classNames}>{children}</div>;
};
