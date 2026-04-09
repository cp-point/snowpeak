import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { Select } from '@/components/inputs/select';
import { SelectOption } from '@/components/inputs/select/SelectOption.ui';
import { TextField } from '@/components/inputs/textField';
import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import { MypageContentHeader } from '../mypageContentHeader';
import { MypageContentHeaderHeading } from '../mypageContentHeader/MypageContentHeaderHeading.ui';
import { MypageContentHeaderLeft } from '../mypageContentHeader/MypageContentHeaderLeft.ui';
import styles from './ReasonForm.module.scss';

export const ExchangeReasonForm = () => {
  return (
    <>
      <MypageContentHeader className={styles['content-header']}>
        <MypageContentHeaderLeft>
          <MypageContentHeaderHeading>
            교환 옵션 및 사유
          </MypageContentHeaderHeading>
        </MypageContentHeaderLeft>
      </MypageContentHeader>
      <HorizontalForm
        rowGap="3rem"
        columnGap="0"
        className={styles['delivery-form']}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12.8rem">
              교환 옵션
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  block
                  className={styles.width}
                  disabled
                  value="Black / M (JK-24AU102)"
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12.8rem">
              수거 방법
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select
                  defaultValue="1"
                  placeholder="수거 방법을 선택해 주세요."
                  className={styles.select}
                >
                  <SelectOption value="1">
                    수거 방법을 선택해 주세요.
                  </SelectOption>
                  <SelectOption value="2">option 2</SelectOption>
                  <SelectOption value="3">option 3</SelectOption>
                </Select>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12.8rem">
              교환 사유
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Select
                  defaultValue="1"
                  placeholder="교환 사유를 선택해 주세요."
                  className={styles.select}
                >
                  <SelectOption value="1">
                    교환 사유를 선택해 주세요.
                  </SelectOption>
                  <SelectOption value="2">option 2</SelectOption>
                  <SelectOption value="3">option 3</SelectOption>
                </Select>
              </HorizontalFormField>
              <HorizontalFormField>
                <TextField
                  block
                  placeholder="기타 사유를 입력해 주세요."
                  className={styles['text-field']}
                />
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
      <h3 className={styles['text-heading']} style={{ fontSize: '1.4rem' }}>
        교환 및 배송비 안내
      </h3>
      <List type="hyphen" size={1} className={styles['exchnage-list']}>
        <ListItem>
          - 물품에 이상이 있어 반품 및 교환을 원하시는 경우 택배비는
          스노우피크가 부담합니다.
        </ListItem>
        <ListItem>
          - 고객 실수, 단순 변심 등으로 인한 반품 요청 시는 택배비가 고객님께
          청구되며, 제품 미개봉 시에만 반품 가능합니다.
        </ListItem>
        <ListItem>
          - 스노우피크 패키지 제품을 구매하셨을 경우 문제의 제품만 교환이
          가능하며 만약 반품 시에는 전 구성 제품을 처음과 동일한 상태로 반품해
          주셔야 합니다.
        </ListItem>
      </List>
    </>
  );
};
