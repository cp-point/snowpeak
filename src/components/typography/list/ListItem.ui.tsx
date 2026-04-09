import type { ComponentPropsWithoutRef } from 'react';

export type ListItemProps = ComponentPropsWithoutRef<'li'>;

export const ListItem = ({ children, ...rest }: ListItemProps) => {
  return <li {...rest}>{children}</li>;
};
