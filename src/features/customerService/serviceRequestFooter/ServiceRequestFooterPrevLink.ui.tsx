import clsx from 'clsx';

import { PrevArrowIcon } from '@/components/icons';

import styles from './ServiceRequestFooter.module.scss';

export const ServiceRequestFooterPrevLink = ({
  className,
  ...rest
}: {
  className?: string;
}) => {
  const classNames = clsx(styles['link-prev'], className);

  return (
    <button className={classNames} {...rest}>
      <PrevArrowIcon size="2.4rem" />
      이전
    </button>
  );
};
