'use client';

import { useState } from 'react';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { DialogTrigger } from '@/components/dialog/DialogTrigger.ui';
import { Checkbox } from '@/components/inputs/checkbox';
import { PolicyArea } from '@/components/typography/policyArea';

import styles from './AgreeNewsletterDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

const data = `
  제1장 총칙 <br />
  주식회사 스노우피크코리아(이하 "회사")는 고객의 개인정보를 소중하게 생각하고 고객의 개인정보를 효과적으로 관리하고 안전하게 보호하기 위하여 최선의 노력을 다 하고 있습니다. 회사는 『정보통신망 이용촉진 및 정보보호 등에 관한 법률』과 정부가 제정한 『표준 개인정보 보호지침』등 개인정보보호 관련 각종 법규를 준수하고 있습니다. 또한 개인정보처리방침을 제정하여 이를 준수하고 있으며, 본 취급방침을 홈페이지에 공개하여 고객께서 언제나 쉽게 열람하실 수 있도록 하고 있습니다.<br />
<br />
  ① 개인정보란 살아있는 개인에 관한 정보로서 아래 각 항에 해당하는 정보를 말합니다.<br />
<br />
  1.성명, 주민등록번호 및 영상 등을 통하여 개인을 알아볼 수 있는 정보<br />
  2.해당 정보만으로는 특정 개인을 알아볼 수 없는 경우에도 다른 정보와 쉽게 결합하여 알아볼 수 있는 정보<br />
  3.1항 또는 2항의 정보를 가명처리하여 원래의 상태로 복원하기위한 추가 정보의 사용, 결합없이는 특정 개인을 알아볼 수 없는 정보(가명정보)<br />
<br />
  ② 회사는 고객의 개인정보를 중요시하며, "정보통신망 이용촉진 및 정보보호 등에 관한 법률", "개인정보 보호법"에 관한 법률을 준수하고 있습니다.<br />
<br />
  ③ 회사는 개인정보처리방침을 통하여 고객께서 제공하시는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다.<br />
<br />
  ④ 회사의 개인정보처리방침은 관련 법령 및 내부 운영 방침의 변경에 따라 변경될 수 있습니다. 개인정보처리방침이 변경되는 경우에는 그 이유 및 변경된 내용을 지체 없이 공지합니다.<br />
<br />
  제2장 수집하는 개인정보의 항목 및 수집 방법<br />
<br />
  ○ 개인정보 수집방법<br />
`;

export const AgreeNewsletterDialog = ({ children, ...props }: DialogProps) => {
  const [isAgree, setIsAgree] = useState(false);

  return (
    <Dialog {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent maxWidth="80rem">
        <DialogTitle>뉴스레터 약관동의</DialogTitle>
        <DialogBox>
          <PolicyArea dangerouslySetInnerHTML={{ __html: data }} />
        </DialogBox>
        <DialogFoot className={styles['dialog-foot']}>
          <div className={styles['agree-area']}>
            <Checkbox
              checked={isAgree}
              onChange={event => {
                setIsAgree(event.target.checked);
              }}
            >
              뉴스레터 구독을 위한 개인정보 수집 및 이용 동의
            </Checkbox>
          </div>
          <DialogClose asChild>
            <Button disabled={!isAgree} className={styles.button}>
              확인
            </Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};
