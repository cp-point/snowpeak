import styles from './MdPick.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MdPickContentProps = ComponentPropsWithRef<'div'>;

export const MdPickContent = ({ children, ...rest }: MdPickContentProps) => {
  return (
    <div className={styles.content} {...rest}>
      {children}
    </div>
  );
};
