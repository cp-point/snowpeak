'use client';

import { CampfieldContentHeader } from '@/features/campfield/campfieldContentHeader';
import { CampfieldContentHeaderHeading } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderHeading.ui';
import { CampfieldContentHeaderLeft } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { IconButton } from '@/components/buttons/iconButton';
import { WarningCircleIcon } from '@/components/icons';
import { Checkbox } from '@/components/inputs/checkbox';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormMessage } from '@/components/inputs/horizontalForm/HorizontalFormMessage.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';
import { Tooltip } from '@/components/tooltip';
import { TooltipDescription } from '@/components/tooltip/TooltipDescription.ui';
import { useTooltip } from '@/components/tooltip/useTooltip';

import styles from './UserInfoForm.module.scss';

export const UserInfoForm = () => {
  const { triggerProps, tooltipProps, isOpen } = useTooltip();

  return (
    <>
      <CampfieldContentHeader className={styles['content-header']}>
        <CampfieldContentHeaderLeft>
          <CampfieldContentHeaderHeading>
            예약자 정보
          </CampfieldContentHeaderHeading>
        </CampfieldContentHeaderLeft>
      </CampfieldContentHeader>
      <HorizontalForm
        rowGap="3rem"
        columnGap="0"
        className={styles['user-info-form']}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12rem">
              이름
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="name"
                  className={styles['input-name']}
                  placeholder="이름을 입력해 주세요."
                  readOnly
                  value="홍길동"
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="tell" width="12rem">
              휴대폰 번호
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="tell"
                  className={styles['input-tell']}
                  placeholder="휴대폰 번호를 입력해주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                휴대폰 번호를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="car-number" width="12rem">
              차량 등록
              <IconButton
                {...triggerProps}
                type="button"
                className={styles['tooltip-button']}
              >
                <WarningCircleIcon />
              </IconButton>
              {isOpen && (
                <Tooltip
                  {...tooltipProps}
                  style={{
                    maxWidth: '34rem',
                    ...tooltipProps.style,
                  }}
                >
                  <TooltipDescription>
                    차량은 사이트당 1대만 등록 가능합니다. <br />
                    추가 차량은 별도 요금이 부과되며, <br />제 1주차장 및 제
                    2주차장을 이용해 주세요.
                  </TooltipDescription>
                </Tooltip>
              )}
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="car-number"
                  className={styles['input-car-number']}
                  placeholder="차량번호를 입력해 주세요. (ex 123가1234)"
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="request" width="12rem">
              요청사항
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="request"
                  className={styles['input-request']}
                  placeholder="요청사항이 있을 경우 입력해 주세요."
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="foreigner" width="12rem">
              <span className="hide">외국인</span>
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Checkbox id="foreigner" defaultChecked>
                  외국인입니다 (I am a foreigner)
                </Checkbox>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="passport" width="12rem">
              여권번호
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="passport"
                  className={styles['input-passport']}
                  placeholder="여권번호를 입력해 주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                여권번호를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="country" width="12rem">
              국가정보
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="country"
                  className={styles['input-country']}
                  placeholder="영문으로 국적을 입력해 주세요."
                  invalid
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                영문으로 국적을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
    </>
  );
};
