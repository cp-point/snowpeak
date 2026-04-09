import clsx from 'clsx';

import styles from './OptionList.module.scss';
import { OptionListItem } from './OptionListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { OptionListItemItem } from './OptionListItem.ui';

interface OderListProps extends ComponentPropsWithRef<'div'> {
  data: OptionListItemItem[];
}

export const OptionList = ({ data, className, ...rest }: OderListProps) => {
  const classNames = clsx(styles['order-list'], className);

  return (
    <div className={classNames} {...rest}>
      <ul className={styles['list-ul']}>
        {data.map(item => (
          <OptionListItem item={item} key={item.id} />
        ))}
      </ul>
    </div>
  );
};
