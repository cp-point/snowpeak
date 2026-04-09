import clsx from 'clsx';

import styles from './HorizontalForm.module.scss';

import type { ComponentPropsWithRef, ElementType } from 'react';
import type { MergeAll } from '@/types';

export type HorizontalFormLabelProps<T extends ElementType = 'label'> =
  MergeAll<
    [
      ComponentPropsWithRef<T>,
      {
        as?: T;
        width?: string;
      },
    ]
  >;

export const HorizontalFormLabel = <T extends ElementType = 'label'>({
  width = '10rem',
  as,
  style,
  children,
  ...rest
}: HorizontalFormLabelProps<T>) => {
  const Element = as ?? 'label';
  const classNames = clsx(styles.label, rest.className);

  return (
    <Element
      className={classNames}
      style={{ '--horizontal-form-pc-label-width': width, ...style }}
      {...rest}
    >
      {children}
    </Element>
  );
};
