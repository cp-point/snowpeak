import type {
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react';

export type ComponentProperty<E, C, P> = ForwardRefExoticComponent<
  PropsWithoutRef<C> & RefAttributes<E>
> &
  P;
