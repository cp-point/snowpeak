import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { PageHeader } from '@/layouts/pageHeader';
import { PageHeaderLeft } from '@/layouts/pageHeader/PageHeaderLeft.ui';
import { PageHeaderTitle } from '@/layouts/pageHeader/PageHeaderTitle.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { StickyArea } from '@/features/campfield/stickyArea';
import { StickyAreaContent } from '@/features/campfield/stickyArea/StickyAreaContent.ui';
import { StickyAreaTarget } from '@/features/campfield/stickyArea/StickyAreaTarget.ui';

import { DiscountForm } from './_components/discountForm';
import { OptionForm } from './_components/optionForm';
import { OrderProduct } from './_components/orderProduct';
import { PaymentForm } from './_components/paymentForm';
import { PaymentInfo } from './_components/paymentInfo';
import { PaymentSummary } from './_components/paymentSummary';
import { UserInfoForm } from './_components/userInfoForm';

const Breadcrumb = [
  { id: 'Home', label: 'Home', href: '/' },
  {
    id: 'Campfield ',
    label: 'Campfield ',
    href: '#',
  },
  {
    id: 'Snow Peak GO  예약',
    label: 'Snow Peak GO  예약',
    href: '#',
  },
];

const paymentSummaryData = {
  title: '가을 숲에서의 하루 오전권',
  subTitle: '에버랜드 캠프필드',
  schedule: '2024.11.19',
  member: '2명',
  fee: '4,000',
  options: {
    price: '300,000',
    options: [
      {
        label: '피크닉 도시락 / 2개',
        value: '100,000',
      },
      {
        label: '피크닉 도시락 / 2개',
        value: '200,000',
      },
    ],
  },
  discount: {
    price: '- 100,000',
    options: [
      {
        label: 'SPpt 사용',
        value: '- 100,000',
      },
    ],
  },
  totalPrice: '2,289,998',
  savingSppt: '999,999',
  savingLvpt: '999,999',
};

const SnowpeakGoCheckoutInfo = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb data={Breadcrumb} />
      </TopArea>
      <MainContainer>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>Snow Peak GO 예약</PageHeaderTitle>
          </PageHeaderLeft>
        </PageHeader>
        <StickyArea>
          <StickyAreaContent>
            <OrderProduct />
            <UserInfoForm />
            <OptionForm />
            <DiscountForm />
            <PaymentForm />
            <PaymentInfo />
          </StickyAreaContent>
          <StickyAreaTarget>
            <PaymentSummary data={paymentSummaryData} />
          </StickyAreaTarget>
        </StickyArea>
      </MainContainer>
    </Main>
  );
};

export default SnowpeakGoCheckoutInfo;
