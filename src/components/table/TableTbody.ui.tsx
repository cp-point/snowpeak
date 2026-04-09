import type { ComponentPropsWithRef } from 'react';

export type TableTbodyProps = ComponentPropsWithRef<'tbody'>;

export const TableTbody = ({ children, ...rest }: TableTbodyProps) => {
  return <tbody {...rest}>{children}</tbody>;
};
