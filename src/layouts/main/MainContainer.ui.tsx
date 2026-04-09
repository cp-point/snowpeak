import clsx from 'clsx';

import styles from './Main.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface MainContainerProps extends ComponentPropsWithRef<'div'> {
  maxWidth?: string;
}

export const MainContainer = ({
  maxWidth,
  className,
  children,
  ...rest
}: MainContainerProps) => {
  const classNames = clsx(styles.container, className);

  return (
    <div
      className={classNames}
      style={maxWidth ? { '--main-max-width': maxWidth } : undefined}
      {...rest}
    >
      {children}
    </div>
  );
};
