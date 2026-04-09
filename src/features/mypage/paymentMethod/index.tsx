import { Button } from '@/components/buttons/button';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import { OnlineTableListCell, OnlineTableListTitle } from '../onlineTableList';
import styles from './PaymentMethod.module.scss';

export const PaymentMethod = (data: { status?: boolean }) => {
  const columns = data.status ? '25rem 25rem auto 25rem' : '25rem auto 25rem';
  return (
    <>
      <MypageContentHeader>
        <MypageContentHeaderLeft className={styles['order-header']}>
          <MypageContentHeaderHeading>결제 수단</MypageContentHeaderHeading>
          <Button size="xsmall">전자영수증 보기</Button>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <TableList columns={columns} className={styles['table-list']}>
        <TableListHeader>
          <TableListRow>
            {data.status && <TableListCell>상태</TableListCell>}
            <TableListCell>결제 방식</TableListCell>
            <TableListCell>결제 일시</TableListCell>
            <TableListCell>결제 금액</TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow className={styles.padding}>
            {data.status && (
              <OnlineTableListTitle className={styles.title}>
                결제취소
              </OnlineTableListTitle>
            )}
            <OnlineTableListCell>삼성카드 / 일시불</OnlineTableListCell>
            <OnlineTableListCell>2024.11.20 00:00:00</OnlineTableListCell>
            <OnlineTableListCell>4,034,500원</OnlineTableListCell>
          </TableListRow>
          {/* <TableListRow className={styles.padding}>
            {data.status && (
              <OnlineTableListTitle className={styles.title}>
                정상결제
              </OnlineTableListTitle>
            )}

            <OnlineTableListCell>삼성카드 / 일시불</OnlineTableListCell>
            <OnlineTableListCell>2024.11.20 00:00:00</OnlineTableListCell>
            <OnlineTableListCell>4,034,500원</OnlineTableListCell>
          </TableListRow> */}
        </TableListBody>
      </TableList>
    </>
  );
};
