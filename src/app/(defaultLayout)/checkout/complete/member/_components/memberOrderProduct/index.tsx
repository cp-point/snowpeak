'use client';

import { useState } from 'react';

import { MemberOrderList } from '@/app/(defaultLayout)/checkout/complete/member/_components/memberOrderList';
import { MemberOrderGift } from '@/app/(defaultLayout)/checkout/complete/member/_components/memberOrderList/MemberOrderGift.ui';
import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { CollapseButton } from '@/components/buttons/collapseButton';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './MemberOrderProduct.module.scss';

const memberOrders = [
  {
    id: 1,
    href: '/',
    image: '/@dummy/img/product.png',
    code: 'JK-24AU102',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    originalPrice: '',
    percentage: '',
    currentPrice: '760,950원',
    discount: '',
    totalDiscount: '',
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
    originalPrice: '',
    percentage: '',
    currentPrice: '760,950원',
    discount: '',
    totalDiscount: '',
  },
];

const giftItems = [
  {
    id: '1',
    href: '/',
    image: '/@dummy/img/product.png',
    code: '(P00000000)',
    title:
      '로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀',
    option: '그레이 / One',
    quantity: 1,
    currentPrice: '0원',
  },
  {
    id: '2',
    href: '/',
    image: '/@dummy/img/product.png',
    code: '(P00000000)',
    title:
      '로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀',
    option: '그레이',
    quantity: 1,
    currentPrice: '0원',
  },
];

export const MemberOrderProduct = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isSingleOrder = memberOrders.length + giftItems.length === 1;

  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            주문 상품 정보
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <TableList columns="auto 20rem 20rem" className={styles['table-list']}>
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
              <MemberOrderList data={memberOrders} />
            </TableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
      <MemberOrderGift data={giftItems} />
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
