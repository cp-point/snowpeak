'use client';

import Link from 'next/link';

import { useTextButtonStyle } from '@/components/buttons/textButton/useTextButtonStyle';

import type { ComponentPropsWithRef } from 'react';
import type { UseTextButtonStyleProps } from '@/components/buttons/textButton/useTextButtonStyle';

type TextButtonLinkProps = ComponentPropsWithRef<typeof Link> &
  UseTextButtonStyleProps;

export const TextButtonLink = ({
  href,
  children,
  variant,
  color,
  size,
  className,
  ...restProps
}: TextButtonLinkProps) => {
  const { classNames } = useTextButtonStyle({
    className,
    color,
    size,
    variant,
  });

  return (
    <Link href={href} className={classNames.button} {...restProps}>
      {children}
    </Link>
  );
};
