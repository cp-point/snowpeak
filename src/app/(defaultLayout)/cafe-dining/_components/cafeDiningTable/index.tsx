import Link from 'next/link';

import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './CafeDiningTable.module.scss';

import type { Route } from 'next/types';

export interface BoardListData {
  id: string;
  type: string;
  title: string;
  date: string;
  href: Route;
}

export interface BoardListProps {
  data: BoardListData[];
}

export const CafeDiningTable = ({ data }: BoardListProps) => {
  return (
    <TableList columns="24rem auto 11rem" className={styles['table-list']}>
      <TableListBody>
        {data.map(item => (
          <TableListRow className={styles.row} key={item.id}>
            <TableListCell className={styles.type}>{item.type}</TableListCell>
            <TableListCell className={styles.title}>
              <Link href={item.href} className={styles.link}>
                {item.title}
              </Link>
            </TableListCell>
            <TableListCell className={styles.date}>{item.date}</TableListCell>
          </TableListRow>
        ))}
      </TableListBody>
    </TableList>
  );
};
