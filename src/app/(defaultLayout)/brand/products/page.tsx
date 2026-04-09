'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import ProductsCycle from '@/app/(defaultLayout)/brand/products/_components/productsCycle';
import ProductsOriginality from '@/app/(defaultLayout)/brand/products/_components/productsOriginality';
import { ProductsQuality } from '@/app/(defaultLayout)/brand/products/_components/productsQuality';
import ProductsValidation from '@/app/(defaultLayout)/brand/products/_components/productsValidation';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';

import styles from './page.module.scss';

gsap.registerPlugin(ScrollTrigger);

const ProductsPage = () => {
  const handleTabChange = () => {
    document.documentElement.scrollIntoView({
      block: 'start',
      behavior: 'instant',
    });
  };

  return (
    <Main className={styles.main}>
      <TopArea>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={[
            {
              id: 'Home',
              label: 'Home',
              href: '/',
            },
            {
              id: 'Brand',
              label: 'Brand',
              href: '/brand',
            },
            {
              id: '제품철학',
              label: '제품철학',
              href: '/brand/products',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <h2 className={`${styles.title} visible-pc`}>제품 철학</h2>

        <Tabs
          className={styles.tabs}
          defaultValue="quality"
          onValueChange={handleTabChange}
        >
          <TabsList className={styles['tab-list']}>
            <TabsTrigger value="quality" className={styles['tab-trigger']}>
              <span>품질</span>
            </TabsTrigger>
            <TabsTrigger value="validation" className={styles['tab-trigger']}>
              <span>가설과 검증</span>
            </TabsTrigger>
            <TabsTrigger value="cycle" className={styles['tab-trigger']}>
              <span>사이클</span>
            </TabsTrigger>
            <TabsTrigger value="originality" className={styles['tab-trigger']}>
              <span>오리지널리티</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="quality">
            <ProductsQuality />
          </TabsContent>
          <TabsContent value="validation">
            <ProductsValidation />
          </TabsContent>
          <TabsContent value="cycle">
            <ProductsCycle />
          </TabsContent>
          <TabsContent value="originality">
            <ProductsOriginality />
          </TabsContent>
        </Tabs>
      </MainContainer>
    </Main>
  );
};

export default ProductsPage;
