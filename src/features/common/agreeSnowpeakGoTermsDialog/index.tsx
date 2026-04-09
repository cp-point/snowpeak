'use client';

import { useState } from 'react';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogClose } from '@/components/dialog/DialogClose.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogFoot } from '@/components/dialog/DialogFoot.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { PolicyArea } from '@/components/typography/policyArea';

import styles from './AgreeSnowpeakGoTermsDialog.module.scss';

import type { DialogProps } from '@/components/dialog';

const data = `
  [스노우피크 에버랜드 캠프필드]<br>
  <br>
  종합 안내 및 이용 수칙<br>
  <br>
  저희 [스노우피크 에버랜드 캠프필드]을 찾아주셔서 감사합니다. 안전하고 즐거운 캠핑을 위해 다음 수칙을 꼭 지켜주시기 바랍니다.<br>
  <br>
  1. 캠핑장 배치도 및 시설 안내<br>
  <br>
  캠핑장 이용에 필요한 주요 시설 및 안전 구역을 확인해 주세요.<br>
  <br>
  (주차구역, 사이트 구역, 편의시설 표시 등)<br>
  <br>
  2. 화기 취급 및 화재 예방<br>
  <br>
  화재는 모두의 안전을 위협합니다. 각별한 주의를 부탁드립니다.<br>
  <br>
  화기 사용: 지정된 시설 또는 화로대에서만 사용해 주세요. 텐트 내부나 인화성 물질 근처에서는 절대 금지합니다.<br>
  <br>
  잔불 확인: 사용 후 숯불, 장작불 등 모든 잔불은 완벽하게 진화해 주세요.<br>
  <br>
  가스 용품: 가스버너, 난로 등 가스 용품 사용 시 충분한 환기를 하고, 잠들기 전에는 반드시 잠가 주세요. 일산화탄소 중독에 유의 바랍니다.<br>
  <br>
  소화기 위치: 비치된 소화기 위치를 확인하고 사용법을 미리 숙지해 주세요.<br>
  <br>
  (소화기는 각 사이트에 비치되어 있으며, 이용 전 위치 숙지해 주세요)<br>
  <br>
  대피로 확인: 화재 발생 시 캠핑장 맵에 표시된 대피로를 따라 신속히 대피해 주세요.<br>
  <br>
  3. 금연 구역 안내<br>
  <br>
  캠핑장 내 모든 구역은 「국민건강증진법」에 의거한 금연 구역입니다.<br>
  <br>
  흡연은 절대 금지되며, 적발 시 관련 법규에 따라 과태료가 부과됩니다.<br>
  <br>
  흡연은 지정된 구역에서만 이용 가능합니다.<br>
  <br>
  흡연구역 외의 지역에서 흡연 시 강제 퇴실 조치가 될 수 있습니다.<br>
  <br>
  4. 안전 및 이용 수칙<br>
  <br>
  모두의 편안한 캠핑을 위해 협조 부탁드립니다.<br>
  <br>
  차량 운행: 캠핑장 내 시속 10km 이하 서행 및 지정 주차 구역 이용. 보행자 안전에 유의해 주세요.<br>
  <br>
  어린이 안전: 어린이는 항상 보호자와 동반하고, 위험 지역에서는 각별히 주의해 주세요.<br>
  <br>
  매너 타임: 오후 10시부터 오전 7시까지는 정숙해 주세요. 다른 이용객을 배려하는 마음 부탁드립니다.<br>
  <br>
  쓰레기 배출: 쓰레기는 분리수거 기준에 맞춰 지정된 분리수거장에 배출해 주세요.<br>
  <br>
  화로재 처리: 남은 화로재는 지정된 장소에 배출하고 잔불이 남아있는지 꼭 확인하세요.<br>
  <br>
  애완동물 동반 시: 항상 목줄을 착용하고, 배변은 즉시 처리하여 타인에게 불편을 주지 않도록 관리해 주세요.<br>
  <br>
  시설물 이용: 캠핑장 시설물을 소중히 사용하고, 파손 시 관리사무소에 알려주세요.<br>
  <br>
  입·퇴실 시간<br>
  <br>
  캠핑 사이트 : 입실 [13:00], 퇴실 [12:00]을 준수해 주세요.<br>
  <br>
  쥬바코 사이트 : 입실 [14:00], 퇴실 [11:00]을 준수해 주세요.<br>
  <br>
  5. CCTV 운영 안내<br>
  <br>
  본 야영장은 이용객의 안전 및 시설 관리를 위해 안전사고 예방 및 도난 방지 목적으로 CCTV를 운영하고 있습니다.<br>
  <br>
  촬영 범위: 야영장 및 공용시설 주변<br>
  <br>
  관리책임자: [관리책임자 성명] [연락처]<br>
  <br>
  6. 비상 연락처 및 문의<br>
  <br>
  위급 상황 발생 시, 주저 말고 연락 주세요.<br>
  <br>
  관리사무소: 031-000-0000 (24시간)<br>
  <br>
  화재/응급 시: 119<br>
  <br>
  기타 문의사항은 관리사무소를 방문해 주세요.<br>
`;

export interface AgreeSnowpeakGoTermsDialogProps extends DialogProps {
  onAgree?: () => void;
}

export const AgreeSnowpeakGoTermsDialog = ({
  onAgree,
  ...props
}: AgreeSnowpeakGoTermsDialogProps) => {
  const [isDisabled, setIsDisabled] = useState(true);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isAtBottom = scrollHeight - scrollTop === clientHeight;

    if (isAtBottom && isDisabled) {
      setIsDisabled(false);
    }
  };

  return (
    <Dialog {...props}>
      <DialogContent maxWidth="80rem">
        <DialogTitle>Snow Peak GO 이용약관</DialogTitle>
        <DialogBox onScroll={handleScroll}>
          <PolicyArea dangerouslySetInnerHTML={{ __html: data }} />
        </DialogBox>
        <DialogFoot className={styles.foot}>
          <DialogClose asChild>
            <Button
              disabled={isDisabled}
              className={styles.button}
              onClick={onAgree}
            >
              동의하기
            </Button>
          </DialogClose>
        </DialogFoot>
      </DialogContent>
    </Dialog>
  );
};
