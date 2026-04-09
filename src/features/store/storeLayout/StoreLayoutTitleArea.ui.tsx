import clsx from 'clsx';

import styles from './StoreLayout.module.scss';

import type { ComponentPropsWithRef } from 'react';

export const StoreLayoutTitleArea = ({
  children,
  className,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles['title-area'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
