import { ProductInfoForm } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoForm';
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
import { ServiceRequestFooterNextLink } from '@/features/customerService/serviceRequestFooter/ServiceRequestFooterNextLink.ui';
import { ServiceRequestHeader } from '@/features/customerService/serviceRequestHeader';
import { ServiceRequestSteps } from '@/features/customerService/serviceRequestSteps';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogCancel } from '@/components/alertDialog/AlertDialogCancel.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

const ProductInfoPage = () => {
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
                href: '/customer-service/as/product-info',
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
              <ServiceRequestSteps currentStep={1} />
              <ServiceRequestHeader>제품 정보 입력</ServiceRequestHeader>
              <ProductInfoForm />
              <ServiceRequestFooter>
                <ServiceRequestFooterNextLink />
              </ServiceRequestFooter>
            </CustomerLayoutContentArea>
          </CustomerLayout>
        </MainContainer>
      </Main>

      {/* 등록 가능 개수 초과 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">등록 가능 개수</AlertDialogTitle>
            <AlertDialogDescription>
              제품은 5개까지 등록 가능합니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 등록 제품 삭제 확인 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">등록 제품 삭제</AlertDialogTitle>
            <AlertDialogDescription>
              해당 제품을 삭제할까요?
              <br />
              입력한 내용이 삭제됩니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogCancel asChild>
              <Button variant="outline">취소</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 수리 제품 미선택 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              수리 제품 미선택
            </AlertDialogTitle>
            <AlertDialogDescription>
              수리 제품을 선택해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 요청사항 미선택 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              요청사항 미선택
            </AlertDialogTitle>
            <AlertDialogDescription>
              요청사항을 선택해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 제품 미등록 알림 */}
      <AlertDialog>
        <AlertDialogContent maxWidth="40rem">
          <AlertDialogBox>
            <AlertDialogTitle className="hide">제품 미등록</AlertDialogTitle>
            <AlertDialogDescription>
              제품 정보 입력 후
              <br />
              제품을 등록해 주세요.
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

export default ProductInfoPage;
