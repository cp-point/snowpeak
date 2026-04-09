import clsx from 'clsx';

import styles from './EmptyPlaceholder.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type EmptyPlaceholderProps = ComponentPropsWithRef<'div'>;

export const EmptyPlaceholder = ({
  className,
  children,
  ...rest
}: EmptyPlaceholderProps) => {
  const classNames = clsx(styles['empty-placeholder'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
