import type { ComponentPropsWithRef } from 'react';

export type TableCaptionProps = ComponentPropsWithRef<'caption'>;

export const TableCaption = ({ children, ...rest }: TableCaptionProps) => {
  return <caption {...rest}>{children}</caption>;
};
