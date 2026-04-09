import { PointOrderProduct } from '@/app/(defaultLayout)/checkout/complete/point/_components/pointOrderProduct';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { CompleteLayoutBottom } from '@/features/checkout/completeLayout/CompleteLayoutBottom.ui';
import { CompleteLayoutHeading } from '@/features/checkout/completeLayout/CompleteLayoutHeading.ui';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import { PointCheckoutInfo } from './_components/pointCheckoutInfo';
import { PointDeliveryInfo } from './_components/pointDeliveryInfo';
import { PointPaymentInfo } from './_components/pointPaymentInfo';

const checkoutInfoData = {
  orderNumber: '20241113173557173148695798195',
  orderDate: '2024.11.18',
};

const PointCheckoutComplete = () => {
  return (
    <Main>
      <MainContainer>
        <TopArea />
        <CompleteLayoutHeading>
          홍설희님의 주문이 정상적으로 처리되었습니다.
        </CompleteLayoutHeading>
        <PointCheckoutInfo data={checkoutInfoData} />
        <PointOrderProduct />
        <PointDeliveryInfo />
        <PointPaymentInfo />
        <CompleteLayoutBottom>
          <Anchor size="large" color="gray" href="/">
            쇼핑 계속하기
          </Anchor>
          <Anchor size="large" href="/">
            주문 상세
          </Anchor>
        </CompleteLayoutBottom>
      </MainContainer>
    </Main>
  );
};

export default PointCheckoutComplete;
