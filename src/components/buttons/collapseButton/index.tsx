'use client';

import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';

import { Arrow } from '@/components/icons';

import styles from './CollapseButton.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface CollapseButtonProps extends ComponentPropsWithRef<'button'> {
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  color?: 'black' | 'gray';
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onValueChange?: (value: boolean) => void;
}

export const CollapseButton = ({
  size = 'medium',
  color = 'gray',
  collapsed,
  defaultCollapsed = false,
  onValueChange,
  className,
  children,
  ...restProps
}: CollapseButtonProps) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const isCollapsedValue = collapsed ?? isCollapsed;

  const classNames = useMemo(() => {
    return {
      button: clsx(
        styles['collapse-button'],
        {
          [styles[size]]: size !== 'medium',
          [styles[color]]: color !== 'gray',
        },
        className,
      ),
      text: clsx(styles.text),
    };
  }, [color, size, className]);

  const handleClick = () => {
    if (collapsed === undefined) {
      setIsCollapsed(prev => !prev);
    }
    onValueChange?.(!isCollapsedValue);
  };

  useEffect(() => {
    if (collapsed !== undefined) {
      setIsCollapsed(collapsed);
    }
  }, [collapsed]);

  return (
    <button
      type="button"
      className={classNames.button}
      onClick={handleClick}
      {...restProps}
    >
      {children}
      <Arrow direction={isCollapsedValue ? 'up' : 'down'} />
    </button>
  );
};
