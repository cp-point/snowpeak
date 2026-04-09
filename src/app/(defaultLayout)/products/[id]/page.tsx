import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { PromotionBannerSlider } from '@/features/common/promotionBannerSlider';
import { ApparelSlider } from '@/features/products/apparelSlider';
import { GearSlider } from '@/features/products/gearSlider';
import { ProductDetailContent } from '@/features/products/productDetailContent';
import { ProductDetailImage } from '@/features/products/productDetailImage';
import { ProductDetailInfo } from '@/features/products/productDetailInfo';
import { RecommendedProducts } from '@/features/products/recommendedProducts';

import styles from './page.module.scss';

const ProductDetail = () => {
  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          maxWidth="132rem"
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            { id: 'Shop', label: 'Shop', href: '/' },
            { id: 'Gear', label: 'Gear', href: '/' },
            { id: '텐트', label: '텐트', href: '/' },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="132rem" className={styles.container}>
        <ProductDetailImage className={styles['product-detail-image']} />
        <ProductDetailInfo className={styles['product-detail-info']} />
        <div className={styles.wrap}>
          <PromotionBannerSlider />
          <ProductDetailContent />
          <GearSlider />
          <ApparelSlider />
          <RecommendedProducts />
        </div>
      </MainContainer>
    </Main>
  );
};

export default ProductDetail;

// 정적배포 설정
export const generateStaticParams = () => {
  return process.env.DEPLOY_ENV === 'static' ? [{ id: '123' }] : [];
};
