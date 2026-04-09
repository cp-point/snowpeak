import Link from 'next/link';

import { PlusIcon } from '@/components/icons';

import { useMoreButtonStyle } from './useMoreButtonStyle';

import type { ComponentPropsWithRef } from 'react';
import type { UseMoreButtonProps } from './useMoreButtonStyle';

type MoreButtonLinkProps = ComponentPropsWithRef<typeof Link> &
  UseMoreButtonProps;

export const MoreButtonLink = ({
  href = '#',
  children,
  ...restProps
}: MoreButtonLinkProps) => {
  const { classNames } = useMoreButtonStyle({});

  return (
    <Link className={classNames.button} href={href} {...restProps}>
      <PlusIcon />
      {children ?? (
        <>
          <PlusIcon />
          더보기
        </>
      )}
    </Link>
  );
};
