import clsx from 'clsx';

import styles from './PointList.module.scss';
import { PointListItem } from './PointListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Point } from './PointListItem.ui';

interface PointListProps extends ComponentPropsWithRef<'ul'> {
  data?: Point[] | undefined;
}

export const PointList = ({ data, className, ...rest }: PointListProps) => {
  const classNames = clsx(styles['point-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map((item, index) => (
        <PointListItem item={item} index={index} key={item.id} />
      ))}
    </ul>
  );
};
