import clsx from 'clsx';

import styles from './FieldEventList.module.scss';
import { FieldEventListItem } from './FieldEventListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Field } from './FieldEventListItem.ui';

interface FieldListProps extends ComponentPropsWithRef<'ul'> {
  data?: Field[] | undefined;
}

export const FieldEventList = ({
  data,
  className,
  ...rest
}: FieldListProps) => {
  const classNames = clsx(styles['field-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map((item, index) => (
        <FieldEventListItem item={item} index={index} key={item.id} />
      ))}
    </ul>
  );
};
