'use client';

import Link from 'next/link';

import { useButtonStyle } from './useButtonStyle';

import type { ComponentPropsWithRef } from 'react';
import type { UseButtonStyleProps } from './useButtonStyle';

type AnchorProps = ComponentPropsWithRef<typeof Link> & UseButtonStyleProps;

export const Anchor = ({
  disabled,
  onClick,
  block,
  children,
  className,
  color,
  size,
  variant,
  ...restProps
}: AnchorProps) => {
  const { classNames } = useButtonStyle({
    block,
    className,
    color,
    disabled,
    size,
    variant,
  });

  return (
    <Link
      className={classNames.button}
      onClick={event => {
        if (disabled) {
          event.preventDefault();
        } else {
          if (onClick) {
            onClick(event);
          }
        }
      }}
      {...restProps}
    >
      {children}
    </Link>
  );
};
