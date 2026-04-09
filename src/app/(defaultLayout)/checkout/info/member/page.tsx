import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { DeliveryForm } from '@/features/checkout/deliveryForm';
import { DiscountForm } from '@/features/checkout/discountForm';
import { StickyArea } from '@/features/checkout/stickyArea';
import { StickyAreaContent } from '@/features/checkout/stickyArea/StickyAreaContent.ui';
import { StickyAreaTarget } from '@/features/checkout/stickyArea/StickyAreaTarget.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { Button } from '@/components/buttons/button';

import { MemberOrderProduct } from './_components/memberOrderProduct';
import { MemberPaymentForm } from './_components/memberPaymentForm';
import { MemberPaymentSummary } from './_components/memberPaymentSummary';

const Breadcrumb = [
  { id: 'Home', label: 'Home', href: '/' },
  {
    id: '장바구니',
    label: '장바구니',
    href: '/cart',
  },
  {
    id: '주문결제',
    label: '주문결제',
    href: '',
  },
];

const memberPaymentSummaryData = {
  totalProductPrice: '150,000',
  deliveryFee: '0',
  discountPrice: '-44,500',
  productDiscount: '-44,500',
  productCoupon: '0',
  spptUse: '0',
  totalPrice: '8,900,000',
  savingSppt: '152,355',
  additionalSppt: '387,770',
  savingLvpt: '387,770',
};

const MemberCheckoutInfo = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb data={Breadcrumb} />
      </TopArea>
      <MainContainer>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>주문결제</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <StickyArea>
          <StickyAreaContent>
            <MemberOrderProduct />
            <DiscountForm />
            <DeliveryForm />
            <MemberPaymentForm />
          </StickyAreaContent>
          <StickyAreaTarget>
            <MemberPaymentSummary data={memberPaymentSummaryData} />
          </StickyAreaTarget>
        </StickyArea>
      </MainContainer>

      <AlertDialog>
        <AlertDialogContent maxWidth="60rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              SPpt 또는 쿠폰 1가지 항목만 할인 적용 가능합니다.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogContent maxWidth="60rem">
          <AlertDialogBox>
            <AlertDialogDescription>
              품절된 상품이 있습니다.
              <br />
              장바구니에서 주문 상품을 다시 선택해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>
    </Main>
  );
};

export default MemberCheckoutInfo;
