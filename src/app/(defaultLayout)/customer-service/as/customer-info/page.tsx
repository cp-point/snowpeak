import CustomerInfoForm from '@/app/(defaultLayout)/customer-service/as/customer-info/_components/customerInfoForm';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { CustomerLayout } from '@/features/customerService/customerLayout';
import { CustomerLayoutContentArea } from '@/features/customerService/customerLayout/CustomerLayoutContentArea.ui';
import { CustomerLayoutSubTitle } from '@/features/customerService/customerLayout/CustomerLayoutSubTitle.ui';
import { CustomerLayoutTitle } from '@/features/customerService/customerLayout/CustomerLayoutTitle.ui';
import { CustomerLayoutTitleArea } from '@/features/customerService/customerLayout/CustomerLayoutTitleArea.ui';
import { ServiceRequestFooter } from '@/features/customerService/serviceRequestFooter';
import { ServiceRequestFooterButton } from '@/features/customerService/serviceRequestFooter/ServiceRequestFooterButton.ui';
import { ServiceRequestFooterPrevLink } from '@/features/customerService/serviceRequestFooter/ServiceRequestFooterPrevLink.ui';
import { ServiceRequestHeader } from '@/features/customerService/serviceRequestHeader';
import { ServiceRequestSteps } from '@/features/customerService/serviceRequestSteps';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

const CustomerInfoPage = () => {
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
                id: 'as',
                label: '유저 서비스 접수',
                href: '/customer-service/as/customer-info',
              },
            ]}
          />
        </TopArea>
        <MainContainer maxWidth="140rem">
          <CustomerLayout>
            <CustomerLayoutTitleArea className="visible-pc">
              <CustomerLayoutTitle>서비스 접수</CustomerLayoutTitle>
              <CustomerLayoutSubTitle>
                캠퍼로서 유저의 마음을 알기에
                <br /> 최선을 다하겠습니다.
              </CustomerLayoutSubTitle>
            </CustomerLayoutTitleArea>
            <CustomerLayoutContentArea>
              <ServiceRequestSteps currentStep={2} />
              <ServiceRequestHeader>접수자 정보 입력</ServiceRequestHeader>
              <CustomerInfoForm />
              <ServiceRequestFooter>
                <ServiceRequestFooterPrevLink />
                <ServiceRequestFooterButton type="submit" form="surveyForm" />
              </ServiceRequestFooter>
            </CustomerLayoutContentArea>
          </CustomerLayout>
        </MainContainer>
      </Main>

      {/* 필수 입력값 미입력 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              필수 입력값 미입력
            </AlertDialogTitle>
            <AlertDialogDescription>
              접수자 정보를 입력해 주세요.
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

export default CustomerInfoPage;
