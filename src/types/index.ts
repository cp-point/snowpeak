export type * from './polymorphic';
export type { ComponentProperty } from './componentProperty';

export type Merge<T, U> = Omit<T, keyof U> & U;

export type MergeAll<T extends unknown[]> = T extends [infer F, ...infer R]
  ? R extends [unknown, ...unknown[]]
    ? Merge<F, MergeAll<R>>
    : F
  : never;
