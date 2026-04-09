import styles from './MdPick.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MdPickTitleProps = ComponentPropsWithRef<'h3'>;

export const MdPickTitle = ({ children, ...rest }: MdPickTitleProps) => {
  return (
    <h3 className={styles.title} {...rest}>
      {children}
    </h3>
  );
};
