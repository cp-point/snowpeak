import { ConfirmDialog } from '@/features/mypage/confirmDialog';
import { ContentBottom, ContentHead } from '@/features/mypage/contentLayout';
import { SidebarLayout } from '@/features/mypage/sidebarLayout';
import { Anchor } from '@/components/buttons/button/Anchor.ui';

import styles from './page.module.scss';
import { ApplyInfo } from './_components/applyInfo';
import { CommentInfo } from './_components/commentInfo';
import { ServiceInfo } from './_components/serviceInfo';
import { UserServiceInfo } from './_components/userServiceInfo';

const servicetInfoData = {
  btnOrderNum: '20241113173557173148695798195',
  orderDate: '2024.11.18',
  orderStatus: '접수신청중',
};

const ServiceDetail = () => {
  return (
    <SidebarLayout>
      <ContentHead>AS 현황 상세</ContentHead>
      <ApplyInfo data={servicetInfoData} />
      <ServiceInfo />
      <UserServiceInfo />
      <CommentInfo />
      <ContentBottom>
        <Anchor
          size="large"
          color="gray"
          href="/"
          className={styles['bottom-anchor']}
        >
          목록
        </Anchor>
        <Anchor size="large" href="/" className={styles['bottom-anchor']}>
          결제하기
        </Anchor>
      </ContentBottom>
      <ConfirmDialog
        description="결제가 완료되었습니다."
        cancelLabel=""
        confirmLabel="확인"
      />
    </SidebarLayout>
  );
};

export default ServiceDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
