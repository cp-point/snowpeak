'use client';

import { OrderList } from '@/app/(defaultLayout)/campfield/snowpeak-go/checkout/info/_components/orderList';
import { CampfieldContentHeader } from '@/features/campfield/campfieldContentHeader';
import { CampfieldContentHeaderHeading } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderHeading.ui';
import { CampfieldContentHeaderLeft } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './OrderProduct.module.scss';

const memberOrders = [
  {
    id: 1,
    href: '/',
    image: '/@dummy/img/campfield-product.jpg',
    title: '텐트 스위트 사이트 A',
    option: '2024.12.13 ~ 2024.12.15',
    quantity: 2,
    originalPrice: '',
    percentage: '',
    currentPrice: '760,950',
    discount: '',
    totalDiscount: '',
    sppt: '20,000',
    lvpt: '50,000',
  },
  {
    id: 2,
    href: '/',
    image: '/@dummy/img/campfield-product.jpg',
    title: '텐트 스위트 사이트 A',
    option: '2024.12.13 ~ 2024.12.15',
    quantity: 2,
    originalPrice: '',
    percentage: '',
    currentPrice: '760,950',
    discount: '',
    totalDiscount: '',
    sppt: '20,000',
    lvpt: '50,000',
  },
];

export const OrderProduct = () => {
  return (
    <>
      <CampfieldContentHeader className={styles['content-header']}>
        <CampfieldContentHeaderLeft>
          <CampfieldContentHeaderHeading>
            예약 상품
          </CampfieldContentHeaderHeading>
        </CampfieldContentHeaderLeft>
      </CampfieldContentHeader>
      <TableList columns="auto 14% 18% 16%" className={styles['table-list']}>
        <TableListHeader>
          <TableListRow>
            <TableListCell>상품 정보</TableListCell>
            <TableListCell>인원</TableListCell>
            <TableListCell>금액</TableListCell>
            <TableListCell>적립 예정</TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow columns="auto" line={false}>
            <TableListCell style={{ padding: '0' }}>
              <OrderList data={memberOrders} />
            </TableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
    </>
  );
};
