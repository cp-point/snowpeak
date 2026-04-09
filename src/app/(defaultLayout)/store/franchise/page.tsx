import { StoreFranchiseForm } from '@/app/(defaultLayout)/store/franchise/_components/storeFranchiseForm';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { StoreLayout } from '@/features/store/storeLayout';
import { StoreLayoutContentArea } from '@/features/store/storeLayout/StoreLayoutContentArea.ui';
import { StoreLayoutSubTitle } from '@/features/store/storeLayout/StoreLayoutSubTitle.ui';
import { StoreLayoutTitle } from '@/features/store/storeLayout/StoreLayoutTitle.ui';
import { StoreLayoutTitleArea } from '@/features/store/storeLayout/StoreLayoutTitleArea.ui';
import { AlertDialog } from '@/components/alertDialog';
import { AlertDialogAction } from '@/components/alertDialog/AlertDialogAction.ui';
import { AlertDialogBox } from '@/components/alertDialog/AlertDialogBox.ui';
import { AlertDialogContent } from '@/components/alertDialog/AlertDialogContent.ui';
import { AlertDialogDescription } from '@/components/alertDialog/AlertDialogDescription.ui';
import { AlertDialogFoot } from '@/components/alertDialog/AlertDialogFoot.ui';
import { AlertDialogTitle } from '@/components/alertDialog/AlertDialogTitle.ui';
import { Button } from '@/components/buttons/button';

import styles from './page.module.scss';

const StoreFranchisePage = () => {
  return (
    <>
      <Main>
        <TopArea>
          <TopAreaBreadcrumb
            data={[
              { id: 'Home', label: 'Home', href: '/' },
              {
                id: 'store',
                label: '매장안내',
                href: '/store',
              },
              {
                id: 'franchise',
                label: '매장 개설 문의',
                href: '/store/franchise',
              },
            ]}
          />
        </TopArea>
        <MainContainer maxWidth="140rem">
          <StoreLayout>
            <StoreLayoutTitleArea className="visible-pc">
              <StoreLayoutTitle>매장 개설 문의</StoreLayoutTitle>
              <StoreLayoutSubTitle>
                캠핑의 즐거움을 나누는 공간,
                <br />
                스노우피크와 함께하세요.
              </StoreLayoutSubTitle>
            </StoreLayoutTitleArea>
            <StoreLayoutContentArea>
              <p className={styles.description}>
                문의하신 내용에 대한 답변은 입력하신 휴대폰번호로 연락드립니다.
              </p>
              <StoreFranchiseForm />
            </StoreLayoutContentArea>
          </StoreLayout>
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

export default StoreFranchisePage;
