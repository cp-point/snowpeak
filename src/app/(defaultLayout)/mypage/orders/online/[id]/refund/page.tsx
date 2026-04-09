import { ApplyCancelList } from '@/features/mypage/applyCancelList';
import { CardGiftItem } from '@/features/mypage/applyCancelList/CardGiftItem.ui';
import { ContentBottom } from '@/features/mypage/contentLayout/ContentBottom.ui';
import { ContentHead } from '@/features/mypage/contentLayout/ContentHead.ui';
import { GuideList } from '@/features/mypage/guideList';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { OrderInfo } from '@/features/mypage/orderInfo';
import { OrderReasonForm } from '@/features/mypage/orderReasonForm/OrderReasonForm.ui';
import { OrderPaymentInfo } from '@/features/mypage/paymentInfo';
import { PaymentMethod } from '@/features/mypage/paymentMethod';
import { PendingInfo } from '@/features/mypage/pendingInfo';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
import { Checkbox } from '@/components/inputs/checkbox';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';

import styles from './page.module.scss';

const checkoutInfoData = {
  orderNumber: '20241113173557173148695798195',
  orderDate: '2024.11.18',
};
const orderItems = [
  {
    id: 1,
    image: '/@dummy/img/product.png',
    href: '/',
    isSoldout: false,
    code: 'JK-24AU102',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: 'Black / M',
    quantity: 1,
    originalPrice: '845,500원',
    percentage: '10%',
    currentPrice: '760,950원',
    discount: '-44,500원',
    totalDiscount: '-44,500원',
    tooltipCoupon: '0 원',
    tooltipDiscount: '- 59,000 원',
    tooltipTotal: '- 59,000 원',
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
    originalPrice: '760,950원',
    percentage: '',
    currentPrice: '',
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
    title: '로고스트랩 증정품',
    option: '그레이',
    quantity: '1',
    currentPrice: '0',
    btnStatus: '',
    textStatus: '배송완료',
  },
];

const guideData = [
  {
    title: '결제 취소 및 환불 안내',
    items: [
      {
        content: (
          <>
            신용카드 결제 취소 시 바로 환불 가능하며, 계좌환불이 필요한 경우
            취소 신청 후 영업일 기준 3~7일 이내에 결제 금액 환불처리가 됩니다.
          </>
        ),
      },
    ],
  },
];

const ApplyCancelDetail = () => {
  return (
    <SidebarLayout>
      <ContentHead>결제 취소 신청</ContentHead>
      <OrderInfo data={checkoutInfoData} />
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
            <TableList columns="3rem auto 20rem">
              <TableListHeader>
                <TableListRow>
                  <TableListCell>
                    <Checkbox size="small" />
                  </TableListCell>
                  <TableListCell>상품 정보</TableListCell>
                  <TableListCell>금액</TableListCell>
                </TableListRow>
              </TableListHeader>
              <TableListBody>
                <TableListRow columns="auto" line={false}>
                  <TableListCell style={{ padding: '0' }}>
                    {orderItems.length > 0 ? (
                      <ApplyCancelList data={orderItems} />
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
      )}
      <CardGiftItem giftItems={giftItems} checkbox={true} />

      <div style={{ marginTop: '6rem' }}>
        <OrderReasonForm />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <OrderPaymentInfo />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PaymentMethod />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PendingInfo />
      </div>
      <GuideList guideItems={guideData} />
      <ContentBottom>
        <Anchor
          color="gray"
          size="large"
          href="/"
          className={styles['bottom-anchor']}
        >
          이전
        </Anchor>
        <Anchor size="large" href="/" className={styles['bottom-anchor']}>
          취소 신청
        </Anchor>
      </ContentBottom>
    </SidebarLayout>
  );
};

export default ApplyCancelDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
