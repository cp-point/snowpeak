import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { PartnershipLayout } from '@/features/businessSolution/partnershipLayout';
import { PartnershipLayoutContentArea } from '@/features/businessSolution/partnershipLayout/PartnershipLayoutContentArea.ui';
import { PartnershipLayoutSubTitle } from '@/features/businessSolution/partnershipLayout/PartnershipLayoutSubTitle.ui';
import { PartnershipLayoutTitle } from '@/features/businessSolution/partnershipLayout/PartnershipLayoutTitle.ui';
import { PartnershipLayoutTitleArea } from '@/features/businessSolution/partnershipLayout/PartnershipLayoutTitleArea.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import styles from './page.module.scss';
import { ContactForm } from './_components/contactForm';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '#' },
  {
    id: 'Business Solution',
    label: 'Business Solution',
    href: '#',
  },
  {
    id: '제휴/견적 문의',
    label: '제휴/견적 문의',
    href: '#',
  },
];

const Partnership = () => {
  return (
    <>
      <Main>
        <TopArea>
          <TopAreaBreadcrumb data={breadcrumbData} />
        </TopArea>
        <MainContainer maxWidth="140rem">
          <PartnershipLayout>
            <PartnershipLayoutTitleArea className="visible-pc">
              <PartnershipLayoutTitle>
                제휴/견적
                <br />
                문의
              </PartnershipLayoutTitle>
              <PartnershipLayoutSubTitle>
                스노우피크는 다양한 제안을 <br />
                언제나 열린 마음으로 기다립니다.
              </PartnershipLayoutSubTitle>
            </PartnershipLayoutTitleArea>
            <PartnershipLayoutContentArea>
              <p className={styles.description}>
                관련 문의는 하단의 내용을 기입 후 제안서와 함께 제출해 주시면
                검토 후 연락드리겠습니다.
                <br />
                제휴 및 협찬 문의는 본 페이지를 통해 접수된 건에 한하여 정식으로
                검토되며,
                <br />
                제안 내용 및 관련 자료는 검토 목적으로만 이용됩니다.
              </p>
              <ContactForm />
            </PartnershipLayoutContentArea>
          </PartnershipLayout>
        </MainContainer>
      </Main>

      {/* 필수 약관 미동의 알림 */}
      <AlertDialog>
        <AlertDialogContent>
          <AlertDialogBox>
            <AlertDialogTitle className="hide">
              필수 약관 미동의
            </AlertDialogTitle>
            <AlertDialogDescription>
              필수 약관에 동의해 주세요.
            </AlertDialogDescription>
          </AlertDialogBox>
          <AlertDialogFoot>
            <AlertDialogAction asChild>
              <Button>확인</Button>
            </AlertDialogAction>
          </AlertDialogFoot>
        </AlertDialogContent>
      </AlertDialog>

      {/* 문의 등록 완료 알림 */}
      <AlertDialog>
        <AlertDialogContent>
          <AlertDialogBox>
            <AlertDialogTitle className="hide">문의 등록 완료</AlertDialogTitle>
            <AlertDialogDescription>
              문의가 등록되었습니다.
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

export default Partnership;
