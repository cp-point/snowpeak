import type { ComponentPropsWithRef } from 'react';

export type TableTheadProps = ComponentPropsWithRef<'thead'>;

export const TableThead = ({ children, ...rest }: TableTheadProps) => {
  return <thead {...rest}>{children}</thead>;
};
