import { createElement } from 'react';
import clsx from 'clsx';

import styles from './List.module.scss';

import type { PolymorphicProps } from '@axa-ch/react-polymorphic-types';
import type { ComponentPropsWithoutRef, ElementType } from 'react';

export const ListDefaultElement: ElementType = 'ul';
export type ListAllowedElements = typeof ListDefaultElement | 'ol';
export type ListSizes = 1 | 2 | 3 | 4 | 5 | 6;

export type ListOwnProps<T extends ListAllowedElements> = Omit<
  ComponentPropsWithoutRef<T>,
  'type'
> & {
  /* 폰트 크기 지정 */
  size?: ListSizes;
  /* 리스트 타입 지정 */
  type?: 'default' | 'hyphen' | 'number';
  /* 색상 지정 */
  color?:
    | 'black'
    | '950'
    | '900'
    | '800'
    | '700'
    | '600'
    | '500'
    | '400'
    | '300'
    | '200'
    | '100';
};

export type ListProps<
  T extends ListAllowedElements = typeof ListDefaultElement,
> = PolymorphicProps<ListOwnProps<T>, T, ListAllowedElements>;

export const List = <T extends ListAllowedElements>({
  as = ListDefaultElement,
  type = 'default',
  size,
  color = 'black',
  className,
  children,
  ...rest
}: ListProps<T>) => {
  const classNames = clsx(
    styles.list,
    {
      [styles[`is-size-${String(size)}`]]: size !== 1,
      [styles[`is-${type}`]]: type !== 'default',
      [styles[`is-${color}-color`]]: color !== 'black',
    },
    className,
  );

  return createElement(
    as,
    {
      ...rest,
      className: classNames,
    },
    children,
  );
};
