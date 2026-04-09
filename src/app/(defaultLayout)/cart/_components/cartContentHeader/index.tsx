import clsx from 'clsx';

import { ContentHeader } from '@/layouts/contentHeader';

import styles from './CartContentHeader.module.scss';

import type { ContentHeaderProps } from '@/layouts/contentHeader';

export const CartContentHeader = ({
  className,
  children,
  ...rest
}: ContentHeaderProps) => {
  const classNames = clsx(styles['cart-content-header'], className);

  return (
    <ContentHeader className={classNames} {...rest}>
      {children}
    </ContentHeader>
  );
};
