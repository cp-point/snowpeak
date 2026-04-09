import clsx from 'clsx';
import Link from 'next/link';

import { InquiryForm } from '@/app/(defaultLayout)/customer-service/inquiry/_components/inquiryForm';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { CustomerLayout } from '@/features/customerService/customerLayout';
import { CustomerLayoutContentArea } from '@/features/customerService/customerLayout/CustomerLayoutContentArea.ui';
import { CustomerLayoutSubTitle } from '@/features/customerService/customerLayout/CustomerLayoutSubTitle.ui';
import { CustomerLayoutTitle } from '@/features/customerService/customerLayout/CustomerLayoutTitle.ui';
import { CustomerLayoutTitleArea } from '@/features/customerService/customerLayout/CustomerLayoutTitleArea.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import styles from './page.module.scss';

const InquiryPage = () => {
  return (
    <>
      <Main>
        <TopArea>
          <TopAreaBreadcrumb
            data={[
              { id: 'Home', label: 'Home', href: '/' },
              {
                id: 'userService',
                label: '유저 서비스',
                href: '/customer-service',
              },
              {
                id: 'inquiry',
                label: '1:1문의',
                href: '/customer-service/inquiry',
              },
            ]}
          />
        </TopArea>
        <MainContainer maxWidth="140rem">
          <CustomerLayout>
            <CustomerLayoutTitleArea className="visible-pc">
              <CustomerLayoutTitle>1:1문의</CustomerLayoutTitle>
              <CustomerLayoutSubTitle>
                문의사항이 있으신가요?
                <br />
                최선을 다해 안내드리겠습니다.
              </CustomerLayoutSubTitle>
            </CustomerLayoutTitleArea>
            <CustomerLayoutContentArea>
              <p className={clsx(styles.description)}>
                문의하신 내용에 대한 답변은&nbsp;
                <br className="visible-mob" />
                마이페이지
                <Link
                  href="/mypage/customer-service/as-inquiry"
                  className={styles['description-link']}
                >
                  1:1 문의내역
                </Link>
                에서 확인 가능합니다.
                <br /> 제품 A/S 관련은
                <Link
                  href="/customer-service/as/product-info"
                  className={styles['description-link']}
                >
                  유저 서비스 접수
                </Link>
                메뉴를 이용해 주세요.
              </p>
              <InquiryForm />
            </CustomerLayoutContentArea>
          </CustomerLayout>
        </MainContainer>
      </Main>

      {/* 필수 약관 미동의 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              필수 약관 미동의
            </AlertDialogTitle>
            <AlertDialogDescription>
              필수 약관에 동의해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 문의 등록 완료 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">문의 등록 완료</AlertDialogTitle>
            <AlertDialogDescription>
              문의가 등록되었습니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default InquiryPage;
