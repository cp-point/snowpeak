'use client';

import { CartContentHeader } from '@/app/(defaultLayout)/cart/_components/cartContentHeader';
import { CartContentHeaderLeft } from '@/app/(defaultLayout)/cart/_components/cartContentHeader/CartContentHeaderLeft.ui';
import { CartList } from '@/app/(defaultLayout)/cart/_components/cartList';
import { CardGiftItem } from '@/app/(defaultLayout)/cart/_components/cartList/CardGiftItem.ui';
import { CheckoutSummary } from '@/app/(defaultLayout)/cart/_components/checkoutSummary';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogCancel } from '@/components/alertDialog/AlertDialogCancel.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

const orderItems = [
  {
    id: 1,
    image: '/@dummy/img/product.png',
    href: '/',
    isSoldout: false,
    code: 'JK-24AU102',
    title: 'TAKIBI Weather Padded Coat',
    desc: '2024.11.21~2024.11.22(1박)',
    subTitle: 'Entry line',
    download: '취급설명서',
    option: '',
    quantity: 1,
    stepperQuantity: 1,
    originalPrice: '845,500원',
    percentage: '10%',
    currentPrice: '760,950원',
    discount: '-44,500원',
    totalDiscount: '-44,500원',
    options: [
      '옵션1옵션1옵션1옵션1옵션1옵션1옵션1옵션1옵션1',
      '옵션2',
      '옵션3',
      '옵션4',
      '옵션5',
    ],
  },
  {
    id: 2,
    image: '/@dummy/img/product-2.png',
    href: '/',
    isSoldout: true,
    code: 'JK-123445',
    title: 'TAKIBI Weather Padded Coat',
    desc: '2024.11.21~2024.11.22(1박)',
    subTitle: 'Entry line',
    download: '취급설명서',
    option: 'Black / M',
    quantity: 1,
    stepperQuantity: 1,
    originalPrice: '',
    percentage: '',
    currentPrice: '760,950원',
    discount: '',
    totalDiscount: '',
    options: [],
  },
];

const checkoutSummaryItems = [
  {
    label: '총 상품 금액',
    value: '2,176,500원',
  },
  {
    label: '배송비',
    value: '0원',
  },
  {
    label: '총 할인 금액',
    value: '999,999원',
  },
  {
    label: '총 결제 금액',
    value: '1,938,850원',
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
    option: '그레이',
    quantity: '1개',
    currentPrice: '0원',
    btnStatus: 'string',
    status: 'string',
  },
  {
    id: '2',
    href: '/',
    image: '/@dummy/img/product.png',
    code: '(P00000000)',
    title:
      '로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀 로고스트랩 증정품 타이틀',
    option: '그레이',
    quantity: '1개',
    currentPrice: '0원',
    btnStatus: 'string',
    status: 'string',
  },
];

export const CartOrderList = () => {
  const isPc = useBreakpoint('pc');

  return (
    <>
      <CartContentHeader>
        <CartContentHeaderLeft>
          <CartContentHeaderLeft>
            {!isPc && <Checkbox size="small" />}
            <button type="button">선택 삭제</button>
            <button type="button">전체 삭제</button>
          </CartContentHeaderLeft>
        </CartContentHeaderLeft>
      </CartContentHeader>
      <TableList columns="3rem auto 20rem 20rem 20rem 3rem">
        <TableListHeader>
          <TableListRow>
            <TableListCell>
              <Checkbox size="small" />
            </TableListCell>
            <TableListCell>상품 정보</TableListCell>
            <TableListCell>수량</TableListCell>
            <TableListCell>금액</TableListCell>
            <TableListCell>선택</TableListCell>
            <TableListCell></TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow columns="auto" line={false}>
            <TableListCell style={{ padding: '0' }}>
              {orderItems.length > 0 ? (
                <CartList data={orderItems} />
              ) : (
                <EmptyPlaceholder>
                  <EmptyPlaceholderWarningIcon />
                  <EmptyPlaceholderDescription>
                    장바구니에 담긴 상품이 없습니다.
                  </EmptyPlaceholderDescription>
                </EmptyPlaceholder>
              )}
            </TableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
      <CheckoutSummary
        items={checkoutSummaryItems}
        style={{ marginTop: '3rem' }}
      />
      <CardGiftItem giftItems={giftItems} style={{ marginTop: '6rem' }} />

      <TableList
        columns="3rem auto 20rem 20rem 20rem 3rem"
        style={{ marginTop: '6rem' }}
      >
        <TableListHeader>
          <TableListRow>
            <TableListCell>
              <Checkbox size="small" />
            </TableListCell>
            <TableListCell>상품 정보</TableListCell>
            <TableListCell>수량</TableListCell>
            <TableListCell>금액</TableListCell>
            <TableListCell>선택</TableListCell>
            <TableListCell></TableListCell>
          </TableListRow>
        </TableListHeader>
        <TableListBody>
          <TableListRow columns="auto" line={false}>
            <TableListCell style={{ padding: '0' }}>
              {orderItems.length > 0 ? (
                <CartList data={orderItems} />
              ) : (
                <EmptyPlaceholder>
                  <EmptyPlaceholderWarningIcon />
                  <EmptyPlaceholderDescription>
                    장바구니에 담긴 상품이 없습니다.
                  </EmptyPlaceholderDescription>
                </EmptyPlaceholder>
              )}
            </TableListCell>
          </TableListRow>
        </TableListBody>
      </TableList>
      <CheckoutSummary
        items={checkoutSummaryItems}
        style={{ marginTop: '3rem' }}
      />

      <AlertDialog>
        <AlertDialogContent maxWidth="43rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              주문할 상품을 선택해 주세요
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogContent maxWidth="43rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              선택한 상품을 삭제하시겠습니까?
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogCancel asChild>
              <Button color="gray">취소</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
