'use client';

import { useMoreButtonStyle } from '@/components/buttons/moreButton/useMoreButtonStyle';
import { PlusIcon } from '@/components/icons';

import type { ComponentPropsWithRef } from 'react';
import type { UseMoreButtonProps } from '@/components/buttons/moreButton/useMoreButtonStyle';

export type MoreButtonProps = ComponentPropsWithRef<'button'> &
  UseMoreButtonProps;

export const MoreButton = ({
  size = 'medium',
  color = 'gray',
  className,
  children,
  ...restProps
}: MoreButtonProps) => {
  const { classNames } = useMoreButtonStyle({ color, size, className });

  return (
    <button type="button" className={classNames.button} {...restProps}>
      {children ?? (
        <>
          <PlusIcon />
          더보기
        </>
      )}
    </button>
  );
};
