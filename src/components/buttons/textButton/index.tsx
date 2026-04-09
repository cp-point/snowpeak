'use client';

import { useTextButtonStyle } from './useTextButtonStyle';

import type { ComponentPropsWithRef } from 'react';
import type { UseTextButtonStyleProps } from './useTextButtonStyle';

type TextButtonProps = ComponentPropsWithRef<'button'> &
  UseTextButtonStyleProps;

export const TextButton = ({
  size = 'medium',
  color = 'gray',
  className,
  children,
  ...restProps
}: TextButtonProps) => {
  const { classNames } = useTextButtonStyle({ className, color, size });

  return (
    <button type="button" className={classNames.button} {...restProps}>
      {children}
    </button>
  );
};
