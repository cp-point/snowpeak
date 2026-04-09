import clsx from 'clsx';

import styles from './Form.module.scss';

import type { ComponentPropsWithRef, ElementType } from 'react';
import type { MergeAll } from '@/types';

export type FormLabelProps<T extends ElementType = 'label'> = MergeAll<
  [
    ComponentPropsWithRef<T>,
    {
      as?: T;
    },
  ]
>;

export const FormLabel = <T extends ElementType = 'label'>({
  as,
  className,
  children,
  ...rest
}: FormLabelProps<T>) => {
  const Element = as ?? 'label';
  const classNames = clsx(styles.label, className);

  return (
    <Element className={classNames} {...rest}>
      {children}
    </Element>
  );
};
