import { ButtonTabs } from '@/features/campfield/buttonTabs';
import { ButtonTabsTrigger } from '@/features/campfield/buttonTabs/BurttonTabsTrigger.ui';
import { ButtonTabsContent } from '@/features/campfield/buttonTabs/ButtonTabsContent.ui';
import { ButtonTabsList } from '@/features/campfield/buttonTabs/ButtonTabsList.ui';

import { SectionTitle } from '../sectionTitle';

interface AmenityGroupProps {
  type: string;
}

export const AmenityGroup = ({ type }: AmenityGroupProps) => {
  return (
    <div>
      <SectionTitle>어메니티</SectionTitle>
      {type === 'tabs' ? (
        <ButtonTabs defaultValue="bathRoom">
          <ButtonTabsList>
            <ButtonTabsTrigger value="bathRoom">BATH ROOM</ButtonTabsTrigger>
            <ButtonTabsTrigger value="bedRoom">BED ROOM</ButtonTabsTrigger>
          </ButtonTabsList>
          <ButtonTabsContent value="bathRoom">
            비누, 보습제, 스노우피크 머리끈, 머리빗, 화장 거울, 배스 타월,
            페이스 타월, 핸드 타월, 미용 티슈, 헤어 드라이기, 슬리퍼
          </ButtonTabsContent>
          <ButtonTabsContent value="bedRoom">
            프리미엄 시몬스 비스타 베드 &#40;필로우 탑 매트리스, 거위털
            매트&#41;, 비스타 침구류 &#40;400수 순면 시트와 거위털 이불&#41;,
            에어컨 &#40;Cool/Hot&#41;, 미니 냉장고, 전기 주전자, 무료 생수, 무료
            티
          </ButtonTabsContent>
        </ButtonTabs>
      ) : (
        <div>
          비누, 보습제, 스노우피크 머리끈, 머리빗, 화장 거울, 배스 타월, 페이스
          타월, 핸드 타월, 미용 티슈, 헤어 드라이기, 슬리퍼
        </div>
      )}
    </div>
  );
};
