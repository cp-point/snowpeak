import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { CompleteLayoutBottom } from '@/features/campfield/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutDescription } from '@/features/campfield/completeLayout/CompleteLayoutDescription.ui';
import { CompleteLayoutHeading } from '@/features/campfield/completeLayout/CompleteLayoutHeading.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import { CheckoutInfo } from './_components/checkoutInfo';
import { DeliveryInfo } from './_components/deliveryInfo';
import { SnowpeakGoBanner } from './_components/snowpeakGoBanner';

const checkoutInfoData = {
  orderNumber: 'F0010109',
  orderDate: '2024.11.18',
};

const SnowpeakGoCheckoutComplete = () => {
  return (
    <Main>
      <MainContainer maxWidth="100rem">
        <TopArea />
        <CompleteLayoutHeading>Snow Peak GO 예약 완료</CompleteLayoutHeading>
        <CompleteLayoutDescription>
          <strong>가을 숲에서의 하루 오전권</strong> 예약이 확정되었습니다.
          <br />
          예약 내역을 변경하고 싶은 경우 취소 후 다시 예약해 주세요.
        </CompleteLayoutDescription>
        <CheckoutInfo data={checkoutInfoData} />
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

export default SnowpeakGoCheckoutComplete;
