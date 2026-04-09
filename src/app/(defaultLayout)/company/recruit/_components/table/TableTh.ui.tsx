import clsx from 'clsx';

import styles from './Table.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface TableThProps extends ComponentPropsWithRef<'th'> {
  verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom';
  textAlign?: 'left' | 'center' | 'right';
  width?: string;
  minWidth?: string;
  maxWidth?: string;
}

export const TableTh = ({
  verticalAlign = 'middle',
  textAlign = 'center',
  width,
  minWidth,
  maxWidth,
  style,
  className,
  children,
  ...rest
}: TableThProps) => {
  const classNames = clsx(
    {
      [styles[verticalAlign]]: verticalAlign !== 'middle',
      [styles[textAlign]]: textAlign !== 'center',
    },
    className,
  );

  return (
    <th
      className={classNames}
      style={{ width, minWidth, maxWidth, ...style }}
      {...rest}
    >
      {children}
    </th>
  );
};
