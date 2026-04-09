'use client';

import { useState } from 'react';

import { Button } from '@/components/buttons/button';
import { Dialog } from '@/components/dialog';
import { DialogBox } from '@/components/dialog/DialogBox.ui';
import { DialogContent } from '@/components/dialog/DialogContent.ui';
import { DialogTitle } from '@/components/dialog/DialogTitle.ui';
import { WarningCircleIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { Form } from '@/components/inputs/form';
import { FormActions } from '@/components/inputs/form/FormActions.ui';
import { FormAsterisk } from '@/components/inputs/form/FormAsterisk.ui';
import { FormField } from '@/components/inputs/form/FormField.ui';
import { FormItem } from '@/components/inputs/form/FormItem.ui';
import { FormLabel } from '@/components/inputs/form/FormLabel.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { TooltipTitle } from '@/components/tooltip/TooltipTitle.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import { MypageContentHeaderRight } from '../mypageContentHeader/MypageContentHeaderRight.ui';
import { ReservationInfoList } from '../reservationInfoList';
import styles from './UserInfo.module.scss';

interface UserInfoProps {
  showActions?: boolean;
}

export const UserInfo = ({ showActions }: UserInfoProps) => {
  const {
    triggerProps: vehicleTriggerProps,
    tooltipProps: vehicleTooltipProps,
    isOpen: vehicleOpen,
  } = useTooltip();
  const {
    triggerProps: petTriggerProps,
    tooltipProps: petTooltipProps,
    isOpen: petOpen,
  } = useTooltip();
  const {
    triggerProps: dialogTriggerProps,
    tooltipProps: dialogTooltipProps,
    isOpen: dialogOpen,
  } = useTooltip();

  const infoItems = [
    { label: '예약자명', value: '홍설희' },
    { label: '휴대폰 번호', value: '010-1234-5678' },
    {
      label: '예약 인원',
      value: (
        <span>
          성인 3명, 아동 3명, 반려견과 함께
          <>
            <button
              type="button"
              {...petTriggerProps}
              style={{ margin: '0 0.4rem', verticalAlign: 'middle' }}
            >
              <WarningCircleIcon />
            </button>
            {petOpen && (
              <Tooltip
                {...petTooltipProps}
                style={{
                  maxWidth: '37rem',
                  ...petTooltipProps.style,
                }}
              >
                <TooltipTitle></TooltipTitle>
                <TooltipDescription>
                  반려견 동반은 캠핑 A사이트에 한해서만 예약 가능합니다. 10kg
                  미만의 소형견만 가능하며, 최대 2마리까지 동반 가능합니다.
                  동물보호법상 지정된 8대 맹견*은 동반 불가합니다.
                  <br />
                  *도사견, 아메리칸 핏불테리어, 아메리칸 스태퍼드셔 테리어,
                  스태퍼드셔 불 테리어, 로트와일러, 티베탄 마스티프, 라이카,
                  오브차카, 캉갈, 울프독
                </TooltipDescription>
              </Tooltip>
            )}
          </>
        </span>
      ),
    },

    {
      label: (
        <span>
          차량 등록
          <>
            <button
              type="button"
              {...vehicleTriggerProps}
              style={{ marginLeft: '0.4rem', verticalAlign: 'bottom' }}
            >
              <WarningCircleIcon />
            </button>
            {vehicleOpen && (
              <Tooltip
                {...vehicleTooltipProps}
                style={{
                  maxWidth: '25rem',
                  ...vehicleTooltipProps.style,
                }}
              >
                <TooltipTitle></TooltipTitle>
                <TooltipDescription>
                  차량은 사이트당 1대만 등록 가능합니다. 추가 차량은 별도 요금이
                  부과되며, 제 1주차장 및 제 2주차장을 이용해 주세요. 차량 등록
                  기간은 예약 기간과 동일합니다.
                </TooltipDescription>
              </Tooltip>
            )}
          </>
        </span>
      ),
      value: '123가1234',
    },
    { label: '여권번호', value: 'M1234567890123' },
    {
      label: '국가정보',
      value: '중국',
    },
    {
      label: '요청사항',
      value: '깨끗한 객실 준비해주세요',
    },
  ];

  const [isForeigner, setIsForeigner] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>예약자 정보</MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
        {showActions && (
          <MypageContentHeaderRight>
            <Button
              size="xsmall"
              onClick={() => {
                setIsDialogOpen(true);
              }}
            >
              예약자 정보 변경
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent>
                <DialogTitle>예약자 정보 변경</DialogTitle>
                <DialogBox>
                  <Form
                    onSubmit={event => {
                      event.preventDefault();
                    }}
                  >
                    <FormItem>
                      <FormLabel htmlFor="name">예약자명</FormLabel>
                      <FormField>
                        <TextField
                          block
                          id="name"
                          placeholder="이름을 입력해 주세요."
                          value="홍길동"
                          disabled
                        />
                      </FormField>
                    </FormItem>

                    <FormItem>
                      <FormLabel htmlFor="phone">
                        휴대폰 번호
                        <FormAsterisk />
                      </FormLabel>
                      <FormField>
                        <TextField
                          block
                          id="phone"
                          placeholder="010-0000-0000"
                        />
                      </FormField>
                    </FormItem>

                    <FormItem>
                      <FormLabel htmlFor="vechicle">
                        차량 등록
                        <button type="button" {...dialogTriggerProps}>
                          <WarningCircleIcon
                            style={{
                              fontSize: '1.5rem',
                              verticalAlign: 'sub',
                              marginLeft: '0.2rem',
                            }}
                          />
                        </button>
                        {dialogOpen && (
                          <Tooltip
                            {...dialogTooltipProps}
                            style={{
                              maxWidth: '25rem',
                              zIndex: '99999',
                              ...dialogTooltipProps.style,
                            }}
                          >
                            <TooltipTitle />
                            <TooltipDescription>
                              차량은 사이트당 1대만 등록 가능합니다. 추가 차량은
                              별도 요금이 부과되며, 제 1주차장 및 제 2주차장을
                              이용해 주세요. 차량 등록 기간은 예약 기간과
                              동일합니다.
                            </TooltipDescription>
                          </Tooltip>
                        )}
                      </FormLabel>
                      <FormField>
                        <TextField
                          block
                          id="vechicle"
                          placeholder="차량번호를 입력해 주세요. (ex 123가1234)"
                        />
                      </FormField>
                    </FormItem>

                    <FormItem>
                      <FormLabel htmlFor="comment">요청사항</FormLabel>
                      <FormField>
                        <Textarea
                          block
                          id="comment"
                          placeholder="요청사항이 있을 경우 입력해 주세요."
                        />
                      </FormField>
                    </FormItem>

                    <FormItem className={styles['form-item-margin']}>
                      <FormField>
                        <Checkbox
                          onChange={e => {
                            setIsForeigner(e.target.checked);
                          }}
                        >
                          외국인입니다 (I am a foreigner)
                        </Checkbox>
                      </FormField>
                    </FormItem>

                    {isForeigner && (
                      <>
                        <FormItem>
                          <FormLabel htmlFor="passport">여권번호</FormLabel>
                          <FormField>
                            <TextField
                              block
                              id="passport"
                              placeholder="여권번호를 입력해 주세요."
                            />
                          </FormField>
                        </FormItem>
                        <FormItem>
                          <FormLabel htmlFor="country">국가정보</FormLabel>
                          <FormField>
                            <TextField
                              block
                              id="country"
                              placeholder="영문으로 국적을 입력해 주세요."
                            />
                          </FormField>
                        </FormItem>
                      </>
                    )}

                    <FormActions className={styles['form-actions']}>
                      <Button type="button" color="gray">
                        취소
                      </Button>
                      <Button type="submit" disabled>
                        변경
                      </Button>
                    </FormActions>
                  </Form>
                </DialogBox>
              </DialogContent>
            </Dialog>
          </MypageContentHeaderRight>
        )}
      </MypageContentHeader>
      <ReservationInfoList
        className={styles['info-list']}
        columns={1}
        labelWidth="12.8rem"
        items={infoItems}
        caption="- 모든 특별 요청 사항 반영 여부는 체크인 시 숙소 여건에 따라 달라질 수 있습니다."
      />
    </>
  );
};
