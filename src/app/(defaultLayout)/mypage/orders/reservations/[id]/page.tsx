// import { useState } from 'react';

// import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { ContentBottom, ContentHead } from '@/features/mypage/contentLayout';
import { DetailInfo } from '@/features/mypage/detailInfo';
import { DetailReservationList } from '@/features/mypage/detailReservationList';
import { MypageContentHeader } from '@/features/mypage/mypageContentHeader';
import { MypageContentHeaderHeading } from '@/features/mypage/mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '@/features/mypage/mypageContentHeader/MypageContentHeaderLeft.ui';
import { MypageContentHeaderRight } from '@/features/mypage/mypageContentHeader/MypageContentHeaderRight.ui';
import { OrderPaymentInfo } from '@/features/mypage/paymentInfo';
import { PaymentMethod } from '@/features/mypage/paymentMethod';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { UserInfo } from '@/features/mypage/userInfo';
import { Accordion } from '@/components/accordion';
import { AccordionContent } from '@/components/accordion/AccordionContent.ui';
import { AccordionItem } from '@/components/accordion/AccordionItem.ui';
import { AccordionTrigger } from '@/components/accordion/AccordionTrigger.ui';
import { Button } from '@/components/buttons/button';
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

const reservationItems = [
  {
    id: 1,
    image: '/@dummy/img/product.png',
    href: '/',
    title: 'TAKIBI Weather Padded Coat',
    desc: '2024.11.21~2024.11.22(1박)',
    quantity: 1,
    originalPrice: '845,500원',
    percentage: '10%',
    currentPrice: '760,950원',
    discount: '-44,500원',
    totalDiscount: '-44,500원',
    textStatus: '예약완료',
    sppt: '20,000',
    lvpt: '50,000',
    addOptions: [
      {
        id: 1,
        image: '/@dummy/img/product.png',
        title: '(추가 옵션) 조식 서비스 성인',
        quantity: 1,
        originalPrice: '60,000원',
      },
      {
        id: 2,
        image: '/@dummy/img/product.png',
        title: '(추가 옵션) 조식 서비스 성인',
        quantity: 1,
        originalPrice: '60,000원',
      },
    ],
  },
];

const ReservationDetail = () => {
  // const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // const handleCancel = () => {
  //   setShowConfirmDialog(false);
  // };

  // const handleConfirm = () => {
  //   setShowConfirmDialog(false);
  // };

  return (
    <SidebarLayout>
      <ContentHead>예약 상세 조회</ContentHead>
      <DetailInfo shareLabel="예약 정보 공유하기" />
      {reservationItems.length > 0 && (
        <div style={{ marginTop: '6rem' }}>
          <MypageContentHeader>
            <MypageContentHeaderLeft>
              <MypageContentHeaderHeading>
                예약 상품 정보
              </MypageContentHeaderHeading>
            </MypageContentHeaderLeft>
            <MypageContentHeaderRight>
              <Button size="xsmall">예약 취소 신청</Button>
            </MypageContentHeaderRight>
          </MypageContentHeader>
          <TableList columns="auto 20rem 20rem 20rem" style={{ borderTop: 0 }}>
            <TableListHeader>
              <TableListRow>
                <TableListCell>상품 정보</TableListCell>
                <TableListCell>적립 예정</TableListCell>
                <TableListCell>금액</TableListCell>
                <TableListCell>예약 상태</TableListCell>
              </TableListRow>
            </TableListHeader>
            <TableListBody>
              <TableListRow columns="auto" line={false}>
                <TableListCell style={{ padding: '0' }}>
                  {reservationItems.length > 0 ? (
                    <DetailReservationList data={reservationItems} />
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
      )}
      <div style={{ marginTop: '6rem' }}>
        <UserInfo showActions={true} />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <OrderPaymentInfo />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <PaymentMethod status={true} />
      </div>
      <div style={{ marginTop: '6rem' }}>
        <MypageContentHeader>
          <MypageContentHeaderLeft>
            <MypageContentHeaderHeading>유의사항</MypageContentHeaderHeading>
          </MypageContentHeaderLeft>
        </MypageContentHeader>
        <Accordion defaultValue="item1" type="single">
          <AccordionItem value="item1">
            <AccordionTrigger>이용 안내</AccordionTrigger>
            <AccordionContent className={styles['accordion-content']}>
              캠프필드 예약 후 현장에서 체크인하지 않을 경우 노쇼로 간주되며,
              예약 요금의 100%가 취소 요금으로 부과됩니다. 예약 일정 변경이
              필요한 경우, 예약 취소 후 재예약을 진행해 주세요.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>프로그램 운영 및 안전 수칙</AccordionTrigger>
            <AccordionContent className={styles['accordion-content']}>
              아코디언의 두 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>장비 대여 및 이용 규정</AccordionTrigger>
            <AccordionContent className={styles['accordion-content']}>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item4">
            <AccordionTrigger>개인정보 보호 및 긴급 연락처</AccordionTrigger>
            <AccordionContent className={styles['accordion-content']}>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item5">
            <AccordionTrigger>취소 규정 안내</AccordionTrigger>
            <AccordionContent className={styles['accordion-content']}>
              아코디언의 세 번째 아이템입니다. 이 영역에는 상세 내용이
              들어갑니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <ContentBottom>
        <Anchor size="large" href="/" className={styles['bottom-anchor']}>
          목록
        </Anchor>
      </ContentBottom>
      {/* {showConfirmDialog && (
        <ConfirmDialog
          open={showConfirmDialog}
          onOpenChange={setShowConfirmDialog}
          maxWidth="54rem"
          description={
            <>
              <div>
                추가 옵션 취소 시 취소수수료를 제외한 금액이 환불됩니다.
                <br /> 취소 수수료 규정을 확인하셨으며, 계속 진행하시겠습니까?
              </div>
            </>
          }
          onCancel={handleCancel}
          onConfirm={handleConfirm}
          cancelLabel="취소"
          confirmLabel="확인"
        />
      )} */}
    </SidebarLayout>
  );
};

export default ReservationDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
