import * as RadixTabs from '@radix-ui/react-tabs';
import clsx from 'clsx';

import { ProductInfoCategory } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoCategory';
import { ProductInfoSearch } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoSearch';
import { ProductInfoTabsContent } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoTabs/ProductInfoTabsContent.ui';
import { ProductInfoTabsList } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoTabs/ProductInfoTabsList.ui';
import { ProductInfoTabsTrigger } from '@/app/(defaultLayout)/customer-service/as/product-info/_components/productInfoTabs/ProductInfoTabsTrigger.ui';
import { Radio } from '@/components/inputs/radio';
import { RadioGroup } from '@/components/inputs/radio/RadioGroup.ui';
import { TextField } from '@/components/inputs/textField';

import styles from './ProductInfoTabs.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type ProductInfoTabsProps = ComponentPropsWithRef<
  typeof RadixTabs.Root
> & {
  purchasedProducts: {
    id: string;
    category: string;
    name: string;
    store: string;
    date: string;
  }[];
};

export const ProductInfoTabs = ({
  className,
  purchasedProducts = [],
  ...rest
}: ProductInfoTabsProps) => {
  const classNames = clsx(styles.tabs, className);
  const categories = [
    { id: '전체', label: '전체' },
    ...[
      ...new Set(
        purchasedProducts
          .map(product => product.category)
          .sort((a, b) => a.localeCompare(b, 'ko')),
      ),
    ].map(category => ({ id: category, label: category })),
  ];

  const searchedProducts = [
    {
      id: 'SBF-146',
      name: '원액션테이블로우 Light Bamboo & 체어 세트',
    },
    {
      id: 'LV-010TR',
      name: '원액션로우테이블',
    },
    {
      id: 'LV-015TR',
      name: '원액션테이블',
    },
    {
      id: 'LV-071TR',
      name: '싱글액션테이블로우M',
    },
    {
      id: 'LV-250',
      name: '원액션랙',
    },
  ];

  return (
    <RadixTabs.Root className={classNames} {...rest} defaultValue="tab1">
      <ProductInfoTabsList className={styles.list}>
        <ProductInfoTabsTrigger value="tab1">
          구매 제품 중 선택
        </ProductInfoTabsTrigger>
        <ProductInfoTabsTrigger value="tab2">제품 검색</ProductInfoTabsTrigger>
        <ProductInfoTabsTrigger value="tab3">직접 입력</ProductInfoTabsTrigger>
      </ProductInfoTabsList>
      <ProductInfoTabsContent value="tab1">
        <div className={styles['select-product']}>
          <div className={styles['select-side']}>
            <ProductInfoCategory
              slides={categories}
              onActiveIndexChange={index => {
                console.log(index);
              }}
            />
          </div>
          <div className={styles['select-list']}>
            <RadioGroup
              name="product-name"
              direction="column"
              className={styles['radio-group']}
              defaultValue={purchasedProducts[0].id}
            >
              {purchasedProducts.map(product => (
                <Radio
                  key={product.id}
                  value={product.id}
                  className={styles.radio}
                >
                  {product.name}&nbsp;
                  <small>
                    ({product.id}
                    {product.store && `, ${product.store}`}
                    {product.date && `, ${product.date}`})
                  </small>
                </Radio>
              ))}
            </RadioGroup>
          </div>
        </div>
        {/* 구매 내역이 없을 때 */}
        {/* <EmptyPlaceholder className={styles['purchase-empty']}>
          <EmptyPlaceholderWarningIcon />
          <EmptyPlaceholderDescription>
            구매 내역이 없습니다.
            <br />
            제품 검색 혹은 직접 입력해 주세요.
          </EmptyPlaceholderDescription>
        </EmptyPlaceholder> */}
      </ProductInfoTabsContent>
      <ProductInfoTabsContent value="tab2">
        <div className={styles['select-product']}>
          <div className={styles['select-side']}>
            <ProductInfoSearch
              block
              type="text"
              placeholder="제품명 또는 품번"
              defaultValue="액션"
              className={styles['search-box']}
            />
          </div>
          <div className={styles['select-list']}>
            <RadioGroup
              name="product-name"
              direction="column"
              defaultValue="1"
              className={styles['radio-group']}
            >
              {searchedProducts.map(product => (
                <Radio
                  key={product.id}
                  value={product.id}
                  className={styles.radio}
                >
                  {product.name}&nbsp;({product.id})
                </Radio>
              ))}
            </RadioGroup>
            {/* 검색 대기 */}
            {/* <div className={styles['search-idle']}>제품을 검색해 주세요.</div> */}
            {/* 검색 결과가 없을 때 */}
            {/* <EmptyPlaceholder className={styles['search-empty']}>
              <EmptyPlaceholderWarningIcon />
              <EmptyPlaceholderDescription
                className={styles['empty-description']}
              >
                검색 결과가 없습니다.
              </EmptyPlaceholderDescription>
            </EmptyPlaceholder> */}
          </div>
        </div>
      </ProductInfoTabsContent>
      <ProductInfoTabsContent value="tab3">
        <div className={styles['product-input']}>
          <TextField
            block
            type="text"
            placeholder="제품명이나 품번을 입력하세요."
          />
        </div>
      </ProductInfoTabsContent>
    </RadixTabs.Root>
  );
};
