import clsx from 'clsx';

import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { CheckoutContentHeaderRight } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderRight.ui';
import { Button } from '@/components/buttons/button';
import { Checkbox } from '@/components/inputs/checkbox';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormMessage } from '@/components/inputs/horizontalForm/HorizontalFormMessage.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';
import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import styles from './PointDeliveryForm.module.scss';

export const PointDeliveryForm = () => {
  return (
    <>
      <CheckoutContentHeader className={styles['content-header']}>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            배송지 정보
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
        <CheckoutContentHeaderRight>
          <Checkbox>주문자와 동일</Checkbox>
        </CheckoutContentHeaderRight>
      </CheckoutContentHeader>
      <HorizontalForm
        rowGap="3rem"
        columnGap="0"
        className={styles['delivery-form']}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="name" width="12.8rem">
              받는 분
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="name"
                  placeholder="받는 분을 입력해 주세요."
                  className={styles['input-name']}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                받는 분을 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="tell" width="12.8rem">
              연락처
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <TextField
                  id="tell"
                  placeholder="연락처를 입력해 주세요."
                  className={styles['input-tell']}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                연락처를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="address" width="12.8rem">
              주소
              <HorizontalFormAsterisk />
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <span className={styles['delivery-address']}>
                  <span
                    className={clsx(
                      styles['delivery-address-row'],
                      styles['delivery-address-row-1'],
                    )}
                  >
                    <TextField
                      id="address"
                      className={styles['input-address']}
                      placeholder="주소"
                      readOnly
                    />
                    <TextField
                      id="addressNumber"
                      className={styles['input-address-number']}
                      placeholder="우편번호"
                      readOnly
                    />
                    <Button
                      variant="outline"
                      className={styles['address-button']}
                    >
                      검 색
                    </Button>
                  </span>
                  <span className={styles['delivery-address-row']}>
                    <TextField
                      id="addressDetail"
                      placeholder="상세주소를 입력해 주세요."
                      className={styles['input-address-detail']}
                    />
                  </span>
                </span>
              </HorizontalFormField>
              <HorizontalFormMessage>
                우편번호를 검색해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="message" width="12.8rem">
              배송 메세지
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <Textarea
                  id="message"
                  placeholder="배송 메시지를 입력해 주세요. (최대 50자)"
                  maxLength={50}
                  className={styles['input-message']}
                />
              </HorizontalFormField>
              <HorizontalFormMessage>
                상세주소를 입력해 주세요.
              </HorizontalFormMessage>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
      <h3 className={styles['text-heading']}>배송 안내</h3>
      <List type="hyphen" size={1} color="700">
        <ListItem>
          - 2건 이상의 상품 주문 시 배송은 분리되어 발송될 수 있습니다.
        </ListItem>
        <ListItem>
          - 택배사의 정책 변경으로 인하여 부피, 무게가 수거 기준을 초과하는 대형
          상품은 대형화물 전문배송업체(경동택배)로 배송됩니다.
        </ListItem>
        <ListItem>
          - 대형 상품은 교환 환불 시 배송비가 상이하며, 각 제품 별 상세 페이지를
          확인해주세요.
        </ListItem>
      </List>
    </>
  );
};
