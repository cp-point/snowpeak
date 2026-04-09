import clsx from 'clsx';

import styles from './Table.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface TableTdProps extends ComponentPropsWithRef<'td'> {
  verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom';
  textAlign?: 'left' | 'center' | 'right';
  width?: string;
  minWidth?: string;
  maxWidth?: string;
}

export const TableTd = ({
  verticalAlign = 'middle',
  textAlign = 'left',
  width,
  minWidth,
  maxWidth,
  style,
  className,
  children,
  ...rest
}: TableTdProps) => {
  const classNames = clsx(
    {
      [styles[verticalAlign]]: verticalAlign !== 'middle',
      [styles[textAlign]]: textAlign !== 'left',
    },
    className,
  );

  return (
    <td
      className={classNames}
      style={{ width, minWidth, maxWidth, ...style }}
      {...rest}
    >
      {children}
    </td>
  );
};
