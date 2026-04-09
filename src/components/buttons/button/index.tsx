'use client';

import { useButtonStyle } from './useButtonStyle';

import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react';
import type { UseButtonStyleProps } from './useButtonStyle';

interface ButtonProps
  extends Omit<ComponentPropsWithRef<'button'>, 'color'>,
    UseButtonStyleProps {
  isDisabled?: boolean;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
}

export const Button = ({
  size = 'medium',
  color = 'default',
  variant = 'default',
  block,
  className,
  disabled,
  onClick,
  children,
  ...restProps
}: ButtonProps) => {
  const { classNames } = useButtonStyle({
    block,
    className,
    color,
    disabled,
    size,
    variant,
  });

  return (
    <button
      type="button"
      className={classNames.button}
      disabled={disabled}
      onClick={event => {
        if (!disabled) {
          if (onClick) {
            (onClick as (e: MouseEvent<HTMLButtonElement>) => void)(event);
          }
        }
      }}
      {...(restProps as ButtonProps)}
    >
      {children}
    </button>
  );
};
