import styles from './CafeDiningMenuList.module.scss';
import { CafeDiningMenuListItem } from './CafeDiningMenuListItem.ui';

import type { CafeDiningMenuListItemItem } from './CafeDiningMenuListItem.ui';

export interface CafeDiningMenuListProps {
  data: CafeDiningMenuListItemItem[];
}

export const CafeDiningMenuList = ({ data }: CafeDiningMenuListProps) => {
  return (
    <ul className={styles['cafe-dining-menu-list']}>
      {data.map(item => {
        return <CafeDiningMenuListItem key={item.id} item={item} />;
      })}
    </ul>
  );
};
