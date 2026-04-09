import clsx from 'clsx';

import styles from './MdPick.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MdPickProps = ComponentPropsWithRef<'div'>;

export const MdPick = ({ className, children, ...rest }: MdPickProps) => {
  const classNames = clsx(styles['md-pick'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
