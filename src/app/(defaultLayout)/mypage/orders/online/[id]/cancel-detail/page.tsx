import { ContentBottom } from '@/features/mypage/contentLayout/ContentBottom.ui';
import { ContentHead } from '@/features/mypage/contentLayout/ContentHead.ui';
import { CustomerInfo } from '@/features/mypage/customerInfo';
import { DetailPurchaseList } from '@/features/mypage/detailPurchaseList';
import { CardGiftItem } from '@/features/mypage/detailPurchaseList/CardGiftItem.ui';
import { GuideList } from '@/features/mypage/guideList';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { OrderDeliveryInfo } from '@/features/mypage/orderDeliveryInfo';
import { OrderInfo } from '@/features/mypage/orderInfo';
import { OrderPaymentInfo } from '@/features/mypage/paymentInfo';
import { PaymentMethod } from '@/features/mypage/paymentMethod';
import { RefundPaymentInfo } from '@/features/mypage/refundPaymentInfo';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Anchor } from '@/components/buttons/button/Anchor.ui';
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
    textStatus: '취소신청',
    btnActions: {
      exchange: false,
      cancel: false,
      return: false,
      paymemtCancel: false,
    },
    sppt: '78,470',
    lvpt: '78,470',
    tooltipCoupon: '',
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
    textStatus: '취소신청중',
    sppt: '78,470',
    lvpt: '78,470',
  },
];

const giftItems = [
  {
    id: '1',
    href: '/',
    image: '/@dummy/img/product.png',
    code: '(P00000000)',
    title: '로고스트랩 증정품 타이틀',
    option: '그레이',
    quantity: '1',
    currentPrice: '0',
    btnStatus: '',
    textStatus: '배송완료',
  },
];

const guideData = [
  {
    title: '주문 취소 및 환불 안내',
    items: [
      {
        content: <>반품상품 수거 및 담당자 확인 후 환불금액이 확정됩니다.</>,
      },
      {
        content: (
          <>
            한 주문에서 여러 건의 취소/반품 진행될 경우, 접수 시 환불예정금액과
            실제 환불금액은 달라질 수 있습니다.
          </>
        ),
      },
    ],
  },
];

const OrderCancelDetail = () => {
  return (
    <SidebarLayout>
      <ContentHead>주문 상세 조회</ContentHead>
      <OrderInfo data={checkoutInfoData} />
      {orderItems.length > 0 && (
        <div style={{ marginTop: '6rem' }}>
          <div>
            <MypageContentHeader className={styles['content-header']}>
              <MypageContentHeaderLeft>
                <MypageContentHeaderHeading>
                  주문 상품 정보
                </MypageContentHeaderHeading>
              </MypageContentHeaderLeft>
            </MypageContentHeader>
            <TableList columns="auto 15rem 15rem 15rem">
              <TableListHeader>
                <TableListRow style={{ marginBottom: '3rem' }}>
                  <TableListCell>상품 정보</TableListCell>
                  <TableListCell>금액</TableListCell>
                  <TableListCell>적립 예정</TableListCell>
                  <TableListCell>주문 상태</TableListCell>
                </TableListRow>
              </TableListHeader>
              <TableListBody>
                <TableListRow columns="auto" line={false}>
                  <TableListCell style={{ padding: '0' }}>
                    {orderItems.length > 0 ? (
                      <DetailPurchaseList data={orderItems} download={true} />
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
      <CardGiftItem giftItems={giftItems} style={{ marginTop: '3rem' }} />

      <div style={{ marginTop: '6rem' }}>
        <OrderDeliveryInfo />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <CustomerInfo />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <OrderPaymentInfo />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PaymentMethod />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <RefundPaymentInfo />
      </div>
      <GuideList guideItems={guideData} />
      <ContentBottom>
        <Anchor size="large" href="/" className={styles['bottom-anchor']}>
          목록
        </Anchor>
      </ContentBottom>
    </SidebarLayout>
  );
};

export default OrderCancelDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
