import { ApplyRefundList } from '@/features/mypage/applyRefundList';
import { CardGiftItem } from '@/features/mypage/applyRefundList/CardGiftItem.ui';
import { CompleteLayoutBottom } from '@/features/mypage/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutHeading } from '@/features/mypage/completeLayout/CompleteLayoutHeading.ui';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './page.module.scss';
import { MemberCheckoutInfo } from './_components/memberCheckoutInfo';

const checkoutInfoData = {
  orderNumber: '20241113173557173148695798195',
  orderDate: '2024.11.18',
};

const orderItems = [
  {
    id: 1,
    image: '/@dummy/img/product-2.png',
    href: '/',
    isSoldout: false,
    code: 'JK-123445',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    reason: '단순변심',
    price: '760,950',
    sppt: (
      <>
        <p>
          <span className={styles.str}>78,470</span> SPpt
        </p>
        <p>
          <span className={styles.str}>78,470</span> SPpt
        </p>
      </>
    ),
  },
  {
    id: 2,
    image: '/@dummy/img/product-2.png',
    href: '/',
    isSoldout: false,
    code: 'JK-123445',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    reason: '단순변심',
    price: '760,950',
    sppt: (
      <>
        <p>
          <span className={styles.str}>78,470</span> SPpt
        </p>
        <p>
          <span className={styles.str}>78,470</span> SPpt
        </p>
      </>
    ),
  },
];

const giftItems = [
  {
    id: 1,
    href: '/',
    image: '/@dummy/img/product.png',
    code: '(P00000000)',
    title: '로고스트랩 증정품',
    option: '그레이',
    quantity: '1',
    reason: '단순변심',
    price: '0',
    sppt: '0',
  },
];

const RefundComplete = () => {
  return (
    <SidebarLayout>
      <CompleteLayoutHeading>
        홍설희님의 주문 취소가 정상적으로 처리되었습니다.
      </CompleteLayoutHeading>
      <MemberCheckoutInfo data={checkoutInfoData} />

      {orderItems.length > 0 && (
        <div style={{ marginTop: '6rem' }}>
          <div>
            <MypageContentHeader className={styles['content-header']}>
              <MypageContentHeaderLeft>
                <MypageContentHeaderHeading>
                  취소 상품 정보
                </MypageContentHeaderHeading>
              </MypageContentHeaderLeft>
            </MypageContentHeader>
            <TableList columns="auto 15rem 15rem 15rem">
              <TableListHeader>
                <TableListRow>
                  <TableListCell>상품 정보</TableListCell>
                  <TableListCell>취소 사유</TableListCell>
                  <TableListCell>환불 예정 금액</TableListCell>
                  <TableListCell>환불 예정 SPpt</TableListCell>
                </TableListRow>
              </TableListHeader>
              <TableListBody>
                <TableListRow columns="auto" line={false}>
                  <TableListCell style={{ padding: '0' }}>
                    {orderItems.length > 0 && (
                      <ApplyRefundList data={orderItems} />
                    )}
                  </TableListCell>
                </TableListRow>
              </TableListBody>
            </TableList>
            <CardGiftItem giftItems={giftItems} />
          </div>
        </div>
      )}
      <CompleteLayoutBottom>
        <Anchor size="large" color="gray" href="/">
          목록
        </Anchor>
        <Anchor size="large" href="/">
          취소 상세
        </Anchor>
      </CompleteLayoutBottom>
    </SidebarLayout>
  );
};

export default RefundComplete;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
