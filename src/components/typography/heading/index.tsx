import { createElement } from 'react';
import clsx from 'clsx';

import styles from './Heading.module.scss';

import type { PolymorphicProps } from '@axa-ch/react-polymorphic-types';
import type { ComponentPropsWithoutRef, ElementType } from 'react';

export const HeadingDefaultElement: ElementType = 'h1';
export type HeadingAllowedElements =
  | typeof HeadingDefaultElement
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6';
export type HeadingSizes = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingOwnProps<T extends HeadingAllowedElements> =
  ComponentPropsWithoutRef<T> & {
    /* 폰트 크기 지정 */
    size?: HeadingSizes;
    /* 기본 폰트 패밀리로 사용여부 */
    defaultFontFamily?: boolean;
  };

export type HeadingProps<
  T extends HeadingAllowedElements = typeof HeadingDefaultElement,
> = PolymorphicProps<HeadingOwnProps<T>, T, HeadingAllowedElements>;

export const Heading = <T extends HeadingAllowedElements>({
  as = HeadingDefaultElement,
  size,
  defaultFontFamily,
  className,
  children,
  ...rest
}: HeadingProps<T>) => {
  const classNames = clsx(
    styles.heading,
    {
      [styles[`is-size-${String(size)}`]]: size !== 1,
      [styles['is-default-font-family']]: defaultFontFamily,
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
