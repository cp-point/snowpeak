import clsx from 'clsx';

import styles from './MemberLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type MemberLayoutTitleProps = ComponentPropsWithRef<'h2'>;

export const MemberLayoutTitle = ({
  children,
  className,
}: MemberLayoutTitleProps) => {
  const classNames = clsx(styles.title, className);

  return <h2 className={classNames}>{children}</h2>;
};
