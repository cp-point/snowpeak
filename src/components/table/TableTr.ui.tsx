import type { ComponentPropsWithRef } from 'react';

export type TableTrProps = ComponentPropsWithRef<'tr'>;

export const TableTr = ({ children, ...rest }: TableTrProps) => {
  return <tr {...rest}>{children}</tr>;
};
