import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { StickyArea } from '@/features/checkout/stickyArea';
import { StickyAreaContent } from '@/features/checkout/stickyArea/StickyAreaContent.ui';
import { StickyAreaTarget } from '@/features/checkout/stickyArea/StickyAreaTarget.ui';

import { GuestDeliveryForm } from './_components/guestDeliveryForm';
import { GuestOrderProduct } from './_components/guestOrderProduct';
import { GuestPaymentForm } from './_components/guestPaymentForm';
import { GuestPaymentSummary } from './_components/guestPaymentSummary';
import { GuestUserInfoForm } from './_components/guestUserInfoForm';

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

const guestPaymentSummaryData = {
  totalProductPrice: '150,000',
  deliveryFee: '0',
  totalPrice: '8,900,000',
};

const GuestCheckoutInfo = () => {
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
            <GuestOrderProduct />
            <GuestUserInfoForm />
            <GuestDeliveryForm />
            <GuestPaymentForm />
          </StickyAreaContent>
          <StickyAreaTarget>
            <GuestPaymentSummary data={guestPaymentSummaryData} />
          </StickyAreaTarget>
        </StickyArea>
      </MainContainer>
    </Main>
  );
};

export default GuestCheckoutInfo;
