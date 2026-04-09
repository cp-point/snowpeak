import type { ComponentPropsWithRef, ElementType } from 'react';
import type { MergeAll } from './index.js';

export interface AsProp<T> {
  as?: T;
}

export type PolymorphicProps<E extends ElementType, CustomProps> = MergeAll<
  [ComponentPropsWithRef<E>, AsProp<E>, CustomProps]
>;
