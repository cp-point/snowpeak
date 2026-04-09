'use client';

import { ProductInfoTabs } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoTabs';
import { ProductInfoUpload } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoUpload';
import { HorizontalForm } from '@/components/inputs/horizontalForm';
import { HorizontalFormAsterisk } from '@/components/inputs/horizontalForm/HorizontalFormAsterisk.ui';
import { HorizontalFormContent } from '@/components/inputs/horizontalForm/HorizontalFormContent.ui';
import { HorizontalFormField } from '@/components/inputs/horizontalForm/HorizontalFormField.ui';
import { HorizontalFormItem } from '@/components/inputs/horizontalForm/HorizontalFormItem.ui';
import { HorizontalFormLabel } from '@/components/inputs/horizontalForm/HorizontalFormLabel.ui';
import { HorizontalFormMessage } from '@/components/inputs/horizontalForm/HorizontalFormMessage.ui';
import { HorizontalFormRow } from '@/components/inputs/horizontalForm/HorizontalFormRow.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { Textarea } from '@/components/inputs/textarea';
import { TextField } from '@/components/inputs/textField';

import styles from './ProductInfoForm.module.scss';

const purchasedProducts = [
  {
    id: 'SBF-146',
    category: '텐트',
    name: '원액션테이블로우 Light Bamboo & 체어 세트',
    store: 'SP 온라인',
    date: '2025.07.10',
  },
  {
    id: 'SD-651-IV',
    category: '테이블 & 체어',
    name: '65th 트레일트리퍼 Pro.1 아이보리',
    store: 'SP 온라인',
    date: '2025.07.10',
  },
  {
    id: 'SD-507IV',
    category: '테이블 & 체어',
    name: '도크돔 Pro.6 아이보리',
    store: 'SP 온라인',
    date: '2025.07.10',
  },
  {
    id: 'TP-430-1',
    category: '텐트',
    name: 'TAKIBI 타프옥타 이너루프',
    store: 'SP 온라인',
    date: '2025.07.10',
  },
  {
    id: 'UG-903',
    category: '타프',
    name: '세퍼레이트 IGT수납케이스 3유닛',
    store: 'SP 온라인',
    date: '2025.07.10',
  },
];

const uploadedFiles = [
  '/@dummy/img/product.png',
  '/@dummy/img/product-2.png',
  '/@dummy/img/product-3.png',
];

export const ProductInfoForm = () => {
  return (
    <HorizontalForm className={styles.form}>
      <HorizontalFormRow>
        <HorizontalFormItem>
          <HorizontalFormLabel width="16rem">
            수리 제품 선택
            <HorizontalFormAsterisk />
          </HorizontalFormLabel>
          <HorizontalFormContent>
            <HorizontalFormField>
              <ProductInfoTabs purchasedProducts={purchasedProducts} />
            </HorizontalFormField>
          </HorizontalFormContent>
        </HorizontalFormItem>
      </HorizontalFormRow>
      <HorizontalFormRow>
        <HorizontalFormItem>
          <HorizontalFormLabel htmlFor="send-product" width="16rem">
            발송구성품
          </HorizontalFormLabel>
          <HorizontalFormContent>
            <HorizontalFormField>
              <TextField
                block
                id="send-product"
                type="text"
                placeholder="제품 발송 시 함께 보내는 구성품을 상세하게 작성해 주세요."
                maxLength={50}
              />
            </HorizontalFormField>
          </HorizontalFormContent>
        </HorizontalFormItem>
      </HorizontalFormRow>
      <HorizontalFormRow>
        <HorizontalFormItem>
          <HorizontalFormLabel htmlFor="request-type" width="16rem">
            요청 사항
            <HorizontalFormAsterisk />
          </HorizontalFormLabel>
          <HorizontalFormContent>
            <HorizontalFormField>
              <RadioGroup className={styles['radio-group']} defaultValue="fix">
                <Radio value="fix">수선</Radio>
                <Radio value="repair">수리</Radio>
                <Radio value="inspection">검품</Radio>
                <Radio value="parts">부품요청</Radio>
                <Radio value="etc">기타</Radio>
              </RadioGroup>
            </HorizontalFormField>
          </HorizontalFormContent>
        </HorizontalFormItem>
      </HorizontalFormRow>
      <HorizontalFormRow>
        <HorizontalFormItem>
          <HorizontalFormLabel htmlFor="request-content" width="16rem">
            의뢰 내용
            <HorizontalFormAsterisk />
          </HorizontalFormLabel>
          <HorizontalFormContent>
            <HorizontalFormField>
              <Textarea
                id="request-content"
                block
                placeholder="의뢰 내용을 자세히 작성해 주세요."
                className={styles.textarea}
                maxLength={500}
                invalid={true}
              />
            </HorizontalFormField>
            <HorizontalFormMessage>
              의뢰 내용을 입력해 주세요.
            </HorizontalFormMessage>
          </HorizontalFormContent>
        </HorizontalFormItem>
      </HorizontalFormRow>
      <HorizontalFormRow>
        <HorizontalFormItem>
          <HorizontalFormLabel width="16rem">제품 사진</HorizontalFormLabel>
          <HorizontalFormContent>
            <HorizontalFormField>
              <ProductInfoUpload data={uploadedFiles} />
            </HorizontalFormField>
          </HorizontalFormContent>
        </HorizontalFormItem>
      </HorizontalFormRow>
    </HorizontalForm>
  );
};
