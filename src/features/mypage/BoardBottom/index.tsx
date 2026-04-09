import styles from './BoardBottom.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const BoardBottom = ({
  children,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  return (
    <div className={styles['user-service-board-bottom']} {...rest}>
      {children}
    </div>
  );
};
