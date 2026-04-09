'use client';

import { GuideList } from '@/features/mypage/guideList/GuideList.ui';
import { OfflinePurchaseList } from '@/features/mypage/offlinePurchaseList';
import { OnlinePurchaseList } from '@/features/mypage/onlinePurchaseList';
import { CardGiftItem } from '@/features/mypage/onlinePurchaseList/CardGiftItem.ui';
import { OrderInfo } from '@/features/mypage/orderInfoList/OrderInfoList.ui';
import { RangeFilter } from '@/features/mypage/rangeFilter';
import { ReservationInfo } from '@/features/mypage/reservationInfo';
import { ReservationList } from '@/features/mypage/reservationList';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import UserInfoArea from '@/features/mypage/userInfoArea';
import { MoreButton } from '@/components/buttons/moreButton';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';
import { TableList } from '@/components/tableList';
import { TableListBody } from '@/components/tableList/TableListBody.ui';
import { TableListCell } from '@/components/tableList/TableListCell.ui';
import { TableListHeader } from '@/components/tableList/TableListHeader.ui';
import { TableListRow } from '@/components/tableList/TableListRow.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';

import styles from './page.module.scss';
import { OfflineOrderInfo } from './_components/offlineOrderInfoList';

const boxInfoDark = {
  theme: 'dark' as const,
  list: [
    { title: '회원등급', description: 'Black' },
    { title: 'SPpt', description: '20,000' },
    { title: 'LVpt', description: '2,000,000' },
    { title: '사용가능쿠폰', description: '2' },
  ],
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
    btnStatus: '배송중',
    tooltipCoupon: '0 원',
    tooltipDiscount: '- 59,000 원',
    tooltipTotal: '- 59,000 원',
  },
  {
    id: 2,
    image: '/@dummy/img/product-2.png',
    href: '/',
    isSoldout: true,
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
    textStatus: '반품신청',
  },
];
const orderInfoItems = {
  orderDate: '2024.11.18',
  btnOrderNum: '20241113173557173148695798195',
};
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

const orderOfflineInfoItems = {
  orderDate: '2024.11.18',
  btnOrderNum: '',
};
const orderOfflineItems = [
  {
    id: 1,
    href: '/',
    isSoldout: false,
    code: 'JK-24AU102',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: '-',
    quantity: 1,
    originalPrice: '845,500원',
    percentage: '10%',
    currentPrice: '760,950원',
    discount: '-44,500원',
    totalDiscount: '-44,500원',
    textStatus: '구매완료',
    location: 'HQ Lounge 목동점',
  },
  {
    id: 2,
    href: '/',
    isSoldout: false,
    code: 'JK-123445',
    title: 'TAKIBI Weather Padded Coat',
    subTitle: 'Entry line',
    option: '-',
    quantity: 1,
    originalPrice: '760,950원',
    percentage: '',
    currentPrice: '',
    discount: '',
    totalDiscount: '',
    textStatus: '주문 취소',
    location: 'HQ Lounge 목동점',
  },
];

const guideData = [
  {
    title: '배송 안내',
    items: [
      {
        content: <>2건 이상 주문 시 합배송 될 수 있습니다.</>,
      },
      {
        content: (
          <>
            주문하신 상품이 이미 배송된 경우에는 주문 취소가 불가하며 반품,
            교환, 환불만 가능합니다.
          </>
        ),
      },
      {
        content: <>일반 상품과 대형 상품은 각각 분리 발송됩니다.</>,
      },
      {
        content: (
          <>
            택배사에 따라 출고 시일이 상이할 수 있습니다. (대형 상품 출고 시
            일반 택배보다 늦어질 수 있습니다.)
          </>
        ),
      },
      {
        content: (
          <>
            주문 취소는 구매 내역 에서 [주문 상태 - 주문 취소] 버튼 선택 시
            가능합니다. (출고 준비 시에는 주문 취소 버튼이 보이지 않습니다.)
          </>
        ),
      },
      {
        content: (
          <>
            배송지 변경은 구매 내역 에서 [주문번호] 클릭 후, 주문 상세화면에서
            수정 가능합니다. (출고 준비 시에는 변경은 불가합니다.)
          </>
        ),
      },
    ],
  },
];

const reservationInfoItems = {
  reservationDate: '2024.11.18',
  btnReservationNum: 'F0010109',
};
const reservationItems = [
  {
    id: 1,
    image: '/@dummy/img/product.png',
    href: '/',
    title: '경기 양평 플레이파크 쥬바코',
    desc: '2024.11.21~2024.11.22(1박)',
    quantity: 1,
    originalPrice: '845,500원',
    percentage: '10%',
    currentPrice: '760,950원',
    discount: '-44,500원',
    totalDiscount: '-44,500원',
    textStatus: '예약완료',
  },
];

const Online = () => {
  return (
    <SidebarLayout showTabs>
      <div className={styles['content-wrap']}>
        <UserInfoArea boxInfo={[boxInfoDark]} memberInfo={true} />
        <div style={{ marginTop: '6rem' }}>
          <h3 className={styles.heading}>주문 결제 정보</h3>
        </div>
        <Tabs defaultValue="tab1">
          <TabsList className={styles['tabs-list']}>
            <TabsTrigger value="tab1" className={styles['tabs-trigger']}>
              온라인 구매 내역
            </TabsTrigger>
            <TabsTrigger value="tab2" className={styles['tabs-trigger']}>
              오프라인 구매 내역
            </TabsTrigger>
            <TabsTrigger value="tab3" className={styles['tabs-trigger']}>
              예약 내역
            </TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <RangeFilter />
            <div className={styles['range-desc']}>
              - 한 번에 조회 가능한 기간은 최대 12개월입니다.
              <br />
              - [주문번호]를 클릭하시면 해당 주문에 대한 상세내역을 확인하실 수
              있습니다.
              <br />- 송장번호 조회는 [주문 상태 - 배송 조회]에서 확인
              가능합니다.
            </div>
            <div className={styles['table-wrapper']}>
              <div className={styles['table-header']}>
                <div className={styles.right}>
                  <Select defaultValue="status1" size="small">
                    <SelectOption value="status1">전체</SelectOption>
                    <SelectOption value="status2">취소완료</SelectOption>
                    <SelectOption value="status3">배송중</SelectOption>
                  </Select>
                </div>
              </div>
              <div className={styles.row}>
                <TableList columns="auto 20rem 20rem">
                  <TableListHeader>
                    <TableListRow className={styles['table-list-row']}>
                      <TableListCell>상품 정보</TableListCell>
                      <TableListCell>금액</TableListCell>
                      <TableListCell>주문 상태</TableListCell>
                    </TableListRow>
                  </TableListHeader>
                  <OrderInfo data={orderInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {orderItems.length > 0 ? (
                          <OnlinePurchaseList data={orderItems} />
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
                <CardGiftItem giftItems={giftItems} />
              </div>
              <div className={styles.row}>
                <TableList columns="auto 20rem 20rem">
                  <OrderInfo data={orderInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {orderItems.length > 0 ? (
                          <OnlinePurchaseList data={orderItems} />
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
            <MoreButton color="black" className={styles['more-button']} />
            <GuideList guideItems={guideData} />
          </TabsContent>
          <TabsContent value="tab2">
            <RangeFilter />
            <div className={styles['range-desc']}>
              - 한 번에 조회 가능한 기간은 최대 12개월입니다.
            </div>
            <div className={styles['table-wrapper']}>
              <div className={styles.row}>
                <div className={styles['table-header']}>
                  <div className={styles.right}>
                    <Select defaultValue="status1" size="small">
                      <SelectOption value="status1">전체</SelectOption>
                      <SelectOption value="status2">취소완료</SelectOption>
                      <SelectOption value="status3">배송중</SelectOption>
                    </Select>
                  </div>
                </div>
                <TableList columns="auto 20rem 20rem 10rem">
                  <TableListHeader>
                    <TableListRow className={styles['table-list-row']}>
                      <TableListCell>상품 정보</TableListCell>
                      <TableListCell>구매 매장</TableListCell>
                      <TableListCell>금액</TableListCell>
                      <TableListCell>구매 상태</TableListCell>
                    </TableListRow>
                  </TableListHeader>
                  <OfflineOrderInfo data={orderOfflineInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {orderOfflineItems.length > 0 ? (
                          <OfflinePurchaseList data={orderOfflineItems} />
                        ) : (
                          <EmptyPlaceholder>
                            <EmptyPlaceholderWarningIcon />
                            <EmptyPlaceholderDescription>
                              기간 내 매장 구매 내역이 없습니다.
                            </EmptyPlaceholderDescription>
                          </EmptyPlaceholder>
                        )}
                      </TableListCell>
                    </TableListRow>
                  </TableListBody>
                </TableList>
              </div>
              <div className={styles.row}>
                <TableList columns="auto 20rem 20rem">
                  <OfflineOrderInfo data={orderOfflineInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {orderOfflineItems.length > 0 ? (
                          <OfflinePurchaseList data={orderOfflineItems} />
                        ) : (
                          <EmptyPlaceholder>
                            <EmptyPlaceholderWarningIcon />
                            <EmptyPlaceholderDescription>
                              기간 내 매장 구매 내역이 없습니다.
                            </EmptyPlaceholderDescription>
                          </EmptyPlaceholder>
                        )}
                      </TableListCell>
                    </TableListRow>
                  </TableListBody>
                </TableList>
              </div>
            </div>
            <MoreButton color="black" className={styles['more-button']} />
          </TabsContent>
          <TabsContent value="tab3">
            <RangeFilter />
            <div className={styles['range-desc']}>
              - 한 번에 조회 가능한 기간은 최대 12개월입니다.
              <br />- [예약번호]를 클릭하시면 해당 예약에 대한 상세내역을
              확인하실 수 있습니다.
            </div>
            <div className={styles['table-wrapper']}>
              <div className={styles['table-header']}>
                <div className={styles.right}>
                  <Select defaultValue="status1" size="small">
                    <SelectOption value="status1">전체</SelectOption>
                    <SelectOption value="status2">취소완료</SelectOption>
                    <SelectOption value="status3">배송중</SelectOption>
                  </Select>
                </div>
              </div>
              <div className={styles.row}>
                <TableList columns="auto 20rem 20rem">
                  <TableListHeader>
                    <TableListRow>
                      <TableListCell>상품 정보</TableListCell>
                      <TableListCell>결제 금액</TableListCell>
                      <TableListCell>예약 상태</TableListCell>
                    </TableListRow>
                  </TableListHeader>
                  <ReservationInfo data={reservationInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {reservationItems.length > 0 ? (
                          <ReservationList data={reservationItems} />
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
              <div className={styles.row}>
                <TableList columns="auto 20rem 20rem">
                  <ReservationInfo data={reservationInfoItems} />
                  <TableListBody>
                    <TableListRow columns="auto" line={false}>
                      <TableListCell style={{ padding: '0' }}>
                        {reservationItems.length > 0 ? (
                          <ReservationList data={reservationItems} />
                        ) : (
                          <EmptyPlaceholder>
                            <EmptyPlaceholderWarningIcon />
                            <EmptyPlaceholderDescription>
                              기간 내 예약 내역이 없습니다.
                            </EmptyPlaceholderDescription>
                          </EmptyPlaceholder>
                        )}
                      </TableListCell>
                    </TableListRow>
                  </TableListBody>
                </TableList>
              </div>
              <div className={styles.actions}>
                <MoreButton color="black" className={styles['more-button']} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SidebarLayout>
  );
};

export default Online;
