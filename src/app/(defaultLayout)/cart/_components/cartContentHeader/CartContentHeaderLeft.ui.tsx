import clsx from 'clsx';

import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';

import styles from './CartContentHeader.module.scss';

import type { ContentHeaderLeftProps } from '@/layouts/contentHeader/ContentHeaderLeft.ui';

export const CartContentHeaderLeft = ({
  className,
  children,
  ...rest
}: ContentHeaderLeftProps) => {
  const classNames = clsx(styles.left, className);

  return (
    <ContentHeaderLeft className={classNames} {...rest}>
      {children}
    </ContentHeaderLeft>
  );
};
