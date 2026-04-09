import styles from './MdPick.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type MdPickDescriptionProps = ComponentPropsWithRef<'p'>;

export const MdPickDescription = ({
  children,
  ...rest
}: MdPickDescriptionProps) => {
  return (
    <p className={styles.description} {...rest}>
      {children}
    </p>
  );
};
