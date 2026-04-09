import clsx from 'clsx';
import Link from 'next/link';

import { NextArrowIcon } from '@/components/icons';

import styles from './ServiceRequestFooter.module.scss';

export const ServiceRequestFooterNextLink = ({
  className,
  ...rest
}: {
  className?: string;
}) => {
  const classNames = clsx(styles['link-next'], className);

  return (
    <Link href="/" className={classNames} {...rest}>
      다음
      <NextArrowIcon size="2.4rem" />
    </Link>
  );
};
