import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AgreeFormDescriptionProps = ComponentPropsWithRef<'div'>;

export const AgreeFormDescription = ({
  className,
  children,
  ...rest
}: AgreeFormDescriptionProps) => {
  const classNames = clsx(styles['agree-form-description'], className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
