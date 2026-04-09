import { ApplyCancelList } from '@/features/mypage/applyCancelList';
import { CompleteLayoutBottom } from '@/features/mypage/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutHeading } from '@/features/mypage/completeLayout/CompleteLayoutHeading.ui';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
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
import { ExchangeReturnInfo } from './_components/exchangeReturnInfo';
import { MemberCheckoutInfo } from './_components/memberCheckoutInfo';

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

const MemberCheckoutComplete = () => {
  return (
    <SidebarLayout>
      <CompleteLayoutHeading>
        홍설희님의 교환 신청이 정상적으로 처리되었습니다.
      </CompleteLayoutHeading>
      <MemberCheckoutInfo data={checkoutInfoData} />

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
        <ExchangeReturnInfo />
      </div>
      <CompleteLayoutBottom>
        <Anchor size="large" color="gray" href="/">
          목록
        </Anchor>
        <Anchor size="large" href="/">
          교환 상세
        </Anchor>
      </CompleteLayoutBottom>
    </SidebarLayout>
  );
};

export default MemberCheckoutComplete;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
