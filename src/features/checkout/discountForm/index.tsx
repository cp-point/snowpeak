import { CheckoutContentHeader } from '@/features/checkout/checkoutContentHeader';
import { CheckoutContentHeaderHeading } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderHeading.ui';
import { CheckoutContentHeaderLeft } from '@/features/checkout/checkoutContentHeader/CheckoutContentHeaderLeft.ui';
import { Checkbox } from '@/components/inputs/checkbox';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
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

import styles from './DiscountForm.module.scss';

export const DiscountForm = () => {
  return (
    <>
      <CheckoutContentHeader>
        <CheckoutContentHeaderLeft>
          <CheckoutContentHeaderHeading>
            SPpt/쿠폰 적용
          </CheckoutContentHeaderHeading>
        </CheckoutContentHeaderLeft>
      </CheckoutContentHeader>
      <HorizontalForm
        rowGap="3rem"
        columnGap="0"
        className={styles['horizontal-form']}
      >
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="sppt" width="12.8rem">
              SPpt
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <span className={styles['input-sppt']}>
                  <span className={styles['input-sppt-field']}>
                    <TextField
                      id="sppt"
                      type="number"
                      className={styles['input-sppt-field-input']}
                      placeholder="0"
                    />
                    <span className={styles['input-sppt-field-unit']}>
                      SPpt
                    </span>
                  </span>

                  <span className={styles['input-sppt-info']}>
                    <span className={styles['input-sppt-info-text']}>
                      보유 :
                      <span className={styles['input-sppt-info-text-value']}>
                        999,999
                      </span>
                      <span className={styles['input-sppt-info-text-unit']}>
                        SPpt
                      </span>
                    </span>
                    <Checkbox size="small">전액 사용</Checkbox>
                  </span>
                </span>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
        <HorizontalFormRow>
          <HorizontalFormItem>
            <HorizontalFormLabel htmlFor="coupon" width="12.8rem">
              쿠폰
            </HorizontalFormLabel>
            <HorizontalFormContent>
              <HorizontalFormField>
                <span className={styles['input-coupon']}>
                  <Select
                    placeholder="쿠폰을 선택해 주세요."
                    className={styles['input-coupon-select']}
                  >
                    <SelectOption value="coupon1">쿠폰 1</SelectOption>
                    <SelectOption value="coupon2">쿠폰 2</SelectOption>
                    <SelectOption value="coupon3">쿠폰 3</SelectOption>
                  </Select>

                  <span className={styles['input-coupon-info']}>
                    <span className={styles['input-coupon-info-text']}>
                      보유 쿠폰 :
                      <span className={styles['input-coupon-info-text-value']}>
                        2
                      </span>
                      장
                    </span>
                    <Checkbox size="small">최대 혜택 바로 적용</Checkbox>
                  </span>
                </span>
              </HorizontalFormField>
            </HorizontalFormContent>
          </HorizontalFormItem>
        </HorizontalFormRow>
      </HorizontalForm>
      <h3 className={styles['text-heading']}>SPpt/쿠폰 적용 안내</h3>
      <List type="hyphen" size={1} color="700">
        <ListItem>- SPpt 또는 쿠폰 1건만 적용 가능합니다.</ListItem>
        <ListItem>- 상품 쿠폰 또는 결제 쿠폰 1건만 적용 가능합니다.</ListItem>
        <ListItem>- 상품 쿠폰은 상품 1개당 1건만 적용 가능합니다.</ListItem>
        <ListItem>
          - 보유 SPpt가 최소 1,000SPpt 이상 보유 시 사용 가능합니다.
        </ListItem>
        <ListItem>- 쿠폰 사용 시 SPpt 적립은 불가능합니다.</ListItem>
      </List>
    </>
  );
};
