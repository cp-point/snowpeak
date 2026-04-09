import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import { OnlinePurchaseList } from '../onlinePurchaseList';
import { OrderInfo } from '../orderInfoList';
import styles from './PurchaseTable.module.scss';

interface OrderInfoData {
  orderDate: string;
  btnOrderNum: string;
}

interface OrderItem {
  id: number;
  image: string;
  href: string;
  isSoldout: boolean;
  code: string;
  title: string;
  subTitle: string;
  option: string;
  quantity: number;
  originalPrice: string;
  percentage: string;
  currentPrice: string;
  discount: string;
  totalDiscount: string;
  textStatus?: string;
  btnStatus?: string;
}

interface GiftItem {
  id: string;
  href: string;
  image: string;
  code: string;
  title: string;
  option: string;
  quantity: string;
  currentPrice: string;
  textStatus?: string;
  btnStatus?: string;
}

interface PurchaseTableProps {
  orderInfo: OrderInfoData;
  orderItems: OrderItem[];
  giftItems?: GiftItem[];
  showSelectFilter?: boolean;
}

export const PurchaseTable = ({
  orderInfo,
  orderItems,
}: PurchaseTableProps) => {
  return (
    <div className={styles['table-wrapper']}>
      <div className={styles['table-header']}>
        <div className={styles.right}>
          <Select defaultValue="status1" size="small">
            <SelectOption value="status1">전체</SelectOption>
            <SelectOption value="status2">취소완료</SelectOption>
            <SelectOption value="status3">배송중</SelectOption>
          </Select>
        </div>
      </div>
      <div className={styles.row}>
        <TableList columns="auto 20rem 20rem">
          <TableListHeader>
            <TableListRow>
              <TableListCell>상품 정보</TableListCell>
              <TableListCell>금액</TableListCell>
              <TableListCell>주문 상태</TableListCell>
            </TableListRow>
          </TableListHeader>
          <OrderInfo data={orderInfo} />
          <TableListBody>
            <TableListRow columns="auto" line={false}>
              <TableListCell style={{ padding: '0' }}>
                {orderItems.length > 0 ? (
                  <OnlinePurchaseList data={orderItems} />
                ) : (
                  <EmptyPlaceholder>
                    <EmptyPlaceholderWarningIcon />
                    <EmptyPlaceholderDescription>
                      기간 내 온라인 구매 내역이 없습니다.
                    </EmptyPlaceholderDescription>
                  </EmptyPlaceholder>
                )}
              </TableListCell>
            </TableListRow>
          </TableListBody>
        </TableList>
      </div>
    </div>
  );
};
