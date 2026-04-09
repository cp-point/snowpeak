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
    id: '캠프필드 예약',
    label: '캠프필드 예약',
    href: '#',
  },
];

const paymentSummaryData = {
  title: '텐트 스위트',
  subTitle: '에버랜드 캠프필드',
  type: '텐트 스위트 사이트 A',
  schedule: '2024.12.13 ~ 2024.12.15 (2박)',
  member: '성인 2명, 아동 1명, 반려견과 함께',
  fee: '1,999,998',
  options: {
    price: '300,000',
    options: [
      {
        label: '조식 서비스 (어른) / 1개',
        value: '100,000',
      },
      {
        label: '조식 서비스 (아동) / 2개',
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

const CampCheckoutInfo = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb data={Breadcrumb} />
      </TopArea>
      <MainContainer>
        <PageHeader style={{ marginTop: '0' }}>
          <PageHeaderLeft>
            <PageHeaderTitle size={2}>캠프필드 예약</PageHeaderTitle>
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

export default CampCheckoutInfo;
