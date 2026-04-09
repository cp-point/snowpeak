import clsx from 'clsx';

import styles from './Main.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface ContainerProps extends ComponentPropsWithRef<'div'> {
  maxWidth?: string;
}

export type MainProps = ComponentPropsWithRef<'main'> & {
  sectionProps?: ComponentPropsWithRef<'section'>;
};

export const Main = ({
  className,
  sectionProps,
  children,
  ...rest
}: MainProps) => {
  const classNames = clsx(styles.main, className);

  return (
    <main className={classNames} {...rest}>
      <section {...sectionProps}>{children}</section>
    </main>
  );
};
