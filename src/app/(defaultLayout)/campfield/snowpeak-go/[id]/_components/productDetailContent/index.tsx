import clsx from 'clsx';

import { ReadMore } from '@/components/others/readMore';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';

import styles from './ProductDetailContent.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface ProductDetailContentData {
  productDetailTemplate: string;
  snowpeakGoNoteTemplate: string;
  snowpeakGoDeliveryTemplate: string;
}

export interface ProductDetailContentProps
  extends ComponentPropsWithRef<typeof Tabs> {
  data: ProductDetailContentData;
}

export const ProductDetailContent = ({
  data,
  ...rest
}: ProductDetailContentProps) => {
  return (
    <Tabs
      defaultValue="content1"
      fullWidth
      className={styles['product-detail-content']}
      {...rest}
    >
      <TabsList>
        <TabsTrigger value="content1">티켓 상세</TabsTrigger>
        <TabsTrigger value="content2">유의사항</TabsTrigger>
        <TabsTrigger value="content3">취소/환불</TabsTrigger>
      </TabsList>
      <TabsContent
        className={clsx(styles['tab-content'], styles['tab-content-1'])}
        value="content1"
      >
        <ReadMore>
          <div
            dangerouslySetInnerHTML={{ __html: data.productDetailTemplate }}
          />
        </ReadMore>
      </TabsContent>
      <TabsContent
        className={clsx(styles['tab-content'], styles['tab-content-2'])}
        value="content2"
      >
        <div
          dangerouslySetInnerHTML={{ __html: data.snowpeakGoNoteTemplate }}
        />
      </TabsContent>
      <TabsContent
        className={clsx(styles['tab-content'], styles['tab-content-3'])}
        value="content3"
      >
        <div
          dangerouslySetInnerHTML={{ __html: data.snowpeakGoDeliveryTemplate }}
        />
      </TabsContent>
    </Tabs>
  );
};
