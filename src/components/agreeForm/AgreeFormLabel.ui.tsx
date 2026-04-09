import clsx from 'clsx';

import styles from './AgreeForm.module.scss';

import type { ComponentPropsWithRef, ElementType } from 'react';
import type { MergeAll } from '@/types';

export type AgreeFormLabelProps<T extends ElementType = 'label'> = MergeAll<
  [
    ComponentPropsWithRef<T>,
    {
      as?: T;
    },
  ]
>;

export const AgreeFormLabel = <T extends ElementType = 'label'>({
  as,
  className,
  children,
  ...rest
}: AgreeFormLabelProps<T>) => {
  const Element = as ?? 'label';
  const classNames = clsx(styles['agree-form-label'], className);

  return (
    <Element className={classNames} {...rest}>
      {children}
    </Element>
  );
};
