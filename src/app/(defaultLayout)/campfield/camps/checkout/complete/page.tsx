import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { CompleteLayoutBottom } from '@/features/campfield/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutDescription } from '@/features/campfield/completeLayout/CompleteLayoutDescription.ui';
import { CompleteLayoutHeading } from '@/features/campfield/completeLayout/CompleteLayoutHeading.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import { CheckoutAddress } from './_components/checkoutAddress';
import { CheckoutInfo } from './_components/checkoutInfo';
import { DeliveryInfo } from './_components/deliveryInfo';
import { SnowpeakGoBanner } from './_components/snowpeakGoBanner';

const checkoutInfoData = {
  orderNumber: '20241113173557173148695798195',
  orderDate: '2024.11.18',
};

const MemberCheckoutComplete = () => {
  return (
    <Main>
      <MainContainer maxWidth="100rem">
        <TopArea />
        <CompleteLayoutHeading>
          에버랜드 캠프필드 예약 완료
        </CompleteLayoutHeading>
        <CompleteLayoutDescription>
          <strong>텐트 스위트 사이트 A</strong> 예약이 확정되었습니다. <br />
          예약 내역을 변경하고 싶은 경우 취소 후 다시 예약해 주세요.
        </CompleteLayoutDescription>
        <CheckoutInfo data={checkoutInfoData} />
        <CheckoutAddress />
        <DeliveryInfo />
        <CompleteLayoutBottom>
          <Anchor size="large" href="#">
            예약 내역
          </Anchor>
        </CompleteLayoutBottom>
      </MainContainer>
      <SnowpeakGoBanner />
    </Main>
  );
};

export default MemberCheckoutComplete;
