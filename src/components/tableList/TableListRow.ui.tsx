import clsx from 'clsx';

import styles from './TableList.module.scss';

import type { ComponentPropsWithRef, CSSProperties } from 'react';

type CustomCSSProperties = CSSProperties & {
  '--table-list-grid-template-columns'?: string;
};

export type TableListRowProps = ComponentPropsWithRef<'div'> & {
  columns?: string;
  line?: boolean;
};

export const TableListRow = ({
  columns,
  line = true,
  className,
  style,
  children,
  ...rest
}: TableListRowProps) => {
  const classNames = clsx(
    styles.row,
    {
      [styles.line]: line,
    },
    className,
  );

  return (
    <div
      role="row"
      className={classNames}
      style={
        {
          '--table-list-grid-template-columns': columns,
          ...style,
        } as CustomCSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
};
