'use client';

import { useState } from 'react';

import { PointOrderList } from '@/app/(defaultLayout)/checkout/info/point/_components/pointOrderList';
import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { CollapseButton } from '@/components/buttons/collapseButton';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './PointOrderProduct.module.scss';

const pointOrders = [
  {
    id: 1,
    href: '/',
    image: '/@dummy/img/product.png',
    code: 'JK-24AU102',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    currentPrice: '760,950',
  },
  {
    id: 2,
    href: '/',
    image: '/@dummy/img/product-2.png',
    code: 'JK-123445',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    currentPrice: '760,950',
  },
];

export const PointOrderProduct = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isSingleOrder = pointOrders.length === 1;

  return (
    <>
      <CheckoutContentHeader className={styles['content-header']}>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            주문 상품 / 총{' '}
            <span style={{ color: '#0011aa', verticalAlign: 'baseline' }}>
              3
            </span>
            개
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <TableList columns="auto 20% 20%" className={styles['table-list']}>
        <TableListHeader>
          <TableListRow>
            <TableListCell>상품 정보</TableListCell>
            <TableListCell>수량</TableListCell>
            <TableListCell>금액</TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow columns="auto" line={false}>
            <TableListCell style={{ padding: '0' }}>
              <PointOrderList data={pointOrders} />
            </TableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
      {!isSingleOrder && (
        <CollapseButton
          color="black"
          size="large"
          collapsed={isOpen}
          onValueChange={value => {
            setIsOpen(value);
          }}
          className={styles['collapse-button']}
        >
          주문 상품 {isOpen ? '간략보기' : '전체보기'}
        </CollapseButton>
      )}
    </>
  );
};
