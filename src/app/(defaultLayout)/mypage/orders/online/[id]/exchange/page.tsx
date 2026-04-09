import { ApplyCancelList } from '@/features/mypage/applyCancelList';
import { ContentBottom } from '@/features/mypage/contentLayout/ContentBottom.ui';
import { ContentHead } from '@/features/mypage/contentLayout/ContentHead.ui';
import { GuideList } from '@/features/mypage/guideList';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { OrderInfo } from '@/features/mypage/orderInfo';
import { ExchangeReasonForm } from '@/features/mypage/reasonForm';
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
import { PickupMethod } from './_components/pickupMethod';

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
];

const guideData = [
  {
    title: '',
    items: [
      {
        content: <>상품 회수지는 기존 배송지와 동일하며, 변경 불가능합니다.</>,
      },
      {
        content: (
          <>
            반품 요청이 확인되면 2~5일 이내 택배사가 방문할 예정입니다. 주소가
            맞는지 확인해주세요.
          </>
        ),
      },
    ],
  },
];

const ApplyExchangeDetail = () => {
  return (
    <SidebarLayout>
      <ContentHead>교환 신청</ContentHead>
      <OrderInfo data={checkoutInfoData} />
      {orderItems.length > 0 && (
        <div style={{ marginTop: '6rem' }}>
          <div>
            <MypageContentHeader className={styles['content-header']}>
              <MypageContentHeaderLeft>
                <MypageContentHeaderHeading>
                  교환 상품 정보
                </MypageContentHeaderHeading>
              </MypageContentHeaderLeft>
            </MypageContentHeader>
            <TableList columns="auto 20rem">
              <TableListHeader>
                <TableListRow>
                  <TableListCell>상품 정보</TableListCell>
                  <TableListCell>금액</TableListCell>
                </TableListRow>
              </TableListHeader>
              <TableListBody>
                <TableListRow columns="auto" line={false}>
                  <TableListCell style={{ padding: '0' }}>
                    {orderItems.length > 0 ? (
                      <ApplyCancelList data={orderItems} checkbox={false} />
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
      <div style={{ marginTop: '6rem' }}>
        <ExchangeReasonForm />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PickupMethod />
      </div>
      <GuideList guideItems={guideData} wrapStyle={{ marginTop: '2rem' }} />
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
          교환 신청
        </Anchor>
      </ContentBottom>
    </SidebarLayout>
  );
};

export default ApplyExchangeDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
