import clsx from 'clsx';

import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';

import styles from './CartContentHeader.module.scss';

import type { ContentHeaderRightProps } from '@/layouts/contentHeader/ContentHeaderRight.ui';

export const CartContentHeaderRight = ({
  className,
  children,
  ...rest
}: ContentHeaderRightProps) => {
  const classNames = clsx(styles.right, className);

  return (
    <ContentHeaderRight className={classNames} {...rest}>
      {children}
    </ContentHeaderRight>
  );
};
