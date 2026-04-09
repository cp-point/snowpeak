import { Table } from '@/components/table';
import { TableCaption } from '@/components/table/TableCaption.ui';
import { TableRoot } from '@/components/table/TableRoot.ui';
import { TableTbody } from '@/components/table/TableTbody.ui';
import { TableTd } from '@/components/table/TableTd.ui';
import { TableTh } from '@/components/table/TableTh.ui';
import { TableTr } from '@/components/table/TableTr.ui';
import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import styles from './PaymentInfo.module.scss';

export const PaymentInfo = () => {
  return (
    <div className={styles['payment-info']}>
      <h3 className={styles['text-heading-2']}>예약 전 꼭 확인해 주세요.</h3>
      <List type="hyphen" size={1} color="700">
        <ListItem>
          - Snow Peak GO 예약 후 현장에서 체크인하지 않을 경우 노쇼로 간주되며,
          예약 요금의 100%가 취소 요금으로 부과됩니다.
        </ListItem>
        <ListItem>
          - 캠프필드 사이트 내 모든 장소는 금연이며, 지정된 장소에서만 흡연이
          가능합니다.
        </ListItem>
      </List>
      <h4 className={styles['text-heading-3']}>취소 규정</h4>
      <Table variant="background" size="small" className={styles.table}>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableTbody>
            <TableTr>
              <TableTh width="16rem">이용일 7일 전까지 취소</TableTh>
              <TableTd>전액 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 6일 전까지 취소</TableTh>
              <TableTd>80% 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 5일 전까지 취소</TableTh>
              <TableTd>60% 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 4일 전까지 취소</TableTh>
              <TableTd>40% 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 3일 전까지 취소</TableTh>
              <TableTd>20% 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 2일 전까지 취소</TableTh>
              <TableTd>0% 환불</TableTd>
            </TableTr>
            <TableTr>
              <TableTh width="16rem">이용일 1일 전 및 당일</TableTh>
              <TableTd>온라인 취소 불가, 개별 문의 접수</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
      <p className={styles['text-desc']}>
        * 단, 예약 확정 후 2시간 이내일 경우 일자에 관계 없이 전액 환불{' '}
      </p>
    </div>
  );
};
