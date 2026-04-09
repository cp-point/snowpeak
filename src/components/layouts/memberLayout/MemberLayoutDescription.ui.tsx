import clsx from 'clsx';

import styles from './MemberLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

type MemberLayoutDescriptionProps = ComponentPropsWithRef<'div'>;

export const MemberLayoutDescription = ({
  children,
  className,
}: MemberLayoutDescriptionProps) => {
  const classNames = clsx(styles.description, className);

  return <div className={classNames}>{children}</div>;
};
