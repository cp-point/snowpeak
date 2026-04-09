import styles from './MdPick.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MdPickBoxProps = ComponentPropsWithRef<'div'>;

export const MdPickBox = ({ children, ...rest }: MdPickBoxProps) => {
  return (
    <div className={styles.box} {...rest}>
      {children}
    </div>
  );
};
