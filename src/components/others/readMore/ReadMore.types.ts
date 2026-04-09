import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface ReadMoreProps extends ComponentPropsWithRef<'div'> {
  children: ReactNode;
}
