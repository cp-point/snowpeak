import { CardGiftItem } from '@/features/mypage/applyCancelList/CardGiftItem.ui';
import { ContentBottom } from '@/features/mypage/contentLayout/ContentBottom.ui';
import { ContentHead } from '@/features/mypage/contentLayout/ContentHead.ui';
import { GuideList } from '@/features/mypage/guideList';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { OrderInfo } from '@/features/mypage/orderInfo';
import { ReturnReasonForm } from '@/features/mypage/returnReasonForm';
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
import { ApplyCancelList } from './_components/applyCancelList';
import { OrderPaymentInfo } from './_components/paymentInfo';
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
    title: '반품 안내',
    items: [
      {
        content: (
          <>
            제품 불량으로 인한 반품은 반드시 스노우피크 고객센터(02)
            6203-1252)에 문의하셔야 처리가 가능합니다.
          </>
        ),
      },
      {
        content: (
          <>
            고객 변심으로 인해 반품을 원하실 경우에는 제품이 처음 상태와
            동일(박스 개봉 시 반품 불가)해야 하며 구매일로부터 7일 이내에 반송해
            주셔야만 100% 환불이 가능합니다.
          </>
        ),
      },
      {
        content: (
          <>
            고객 변심으로 인한 반품접수는 좌측상단 메뉴선택 -[MY PAGE - 주문목록
            - 주문번호 클릭 후 하단]에서 반품요청 시 가능합니다. (인터넷 사이버
            몰 이용 표준 약관 제15조 철회 부분)
          </>
        ),
      },
    ],
  },
];

const guideMethodData = [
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

const ApplyReturnDetail = () => {
  return (
    <SidebarLayout>
      <ContentHead>반품 신청</ContentHead>
      <OrderInfo data={checkoutInfoData} />
      {orderItems.length > 0 && (
        <div style={{ marginTop: '6rem' }}>
          <div>
            <MypageContentHeader className={styles['content-header']}>
              <MypageContentHeaderLeft>
                <MypageContentHeaderHeading>
                  반품 상품 정보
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
                      <ApplyCancelList data={orderItems} checkbox={true} />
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
        <ReturnReasonForm />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PickupMethod />
      </div>
      <GuideList
        guideItems={guideMethodData}
        wrapStyle={{ marginTop: '2rem' }}
      />
      <div style={{ marginTop: '6rem' }}>
        <OrderPaymentInfo />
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
          반품 신청
        </Anchor>
      </ContentBottom>
    </SidebarLayout>
  );
};

export default ApplyReturnDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
