import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { PolicyArea } from '@/components/typography/policyArea';

import type { DialogProps } from '@/components/dialog';

const data = `
  스노우피크 포인트 회원약관<br>
  <br>
  제1조 <용어의 정의><br>
  (1) 스노우피크 포인트 카드 회원 (이하 「회원」이라고 함)이라 함은 본 약관을 승인하고 주식회사 스노우피크코리아 (이하 「당사」라고 함)의 웹사이트에서 회원가입을 완료한 고객을 말합니다.<br>
<br>
  (2) 포인트 서비스란 당사가 지정한 포인트 서비스의 대상이 되는 상품(이하’포인트상품’) 구매 및 체험서비스(이하’포인트대상서비스’)의 이용 시 제4조에서 정하는 요건에 따라 포인트를 부여하거나 사용하는 서비스를 말합니다.<br>
<br>
  (3) 포인트는 1 포인트를 1원으로 사용하는 Snow Peak Point (스노우피크 포인트 이하"SPpt")와 회원 등급을 구분하기 위해 사용하는 Life Value Point (라이프 밸류 포인트, 이하"LVpt")의 두 종류가 있습니다. 또 본 약관에서,"포인트"의 용어는 문맥에 따라 SPpt와 LVpt를 아울러 지칭하는 것으로 합니다.<br>
<br>
  (4) 회원은 다음과 같이 서로 다른 7개의 등급으로 구별하고, 제4조에 따라 각 등급별로 서로 다른 포인트 적립률을 적용합니다.  <br><br>
  ① 레귤러 회원<br>
  ② 실버 회원<br>
  ③ 골드 회원<br>
  ④ 플래티넘 회원<br>
  ⑤ 블랙 회원<br>
  ⑥ 사파이어 회원<br>
  ⑦ 다이아몬드 회원<br>
<br>
  제2조 <회원가입><br>
  회원가입은 본 약관 및 개인정보처리방침에 동의한 후 절차에 따라 회원가입 필수 입력내용을 작성하여야 합니다.<br>
`;

export const AllPointTermsDialog = ({ children, ...props }: DialogProps) => {
  return (
    <Dialog {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent maxWidth="80rem">
        <DialogTitle>포인트 회원 약관</DialogTitle>
        <DialogBox>
          <div style={{ marginBottom: '2rem' }}>
            <Select defaultValue="2025.12.06">
              <SelectOption value="2025.12.06">
                포인트 회원 약관 (2025.12.06)
              </SelectOption>
              <SelectOption value="2024.12.06">
                포인트 회원 약관 (2024.12.06)
              </SelectOption>
            </Select>
          </div>
          <PolicyArea dangerouslySetInnerHTML={{ __html: data }} />
        </DialogBox>
      </DialogContent>
    </Dialog>
  );
};
