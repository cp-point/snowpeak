'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { renderCustomBullet } from '@/features/main/pagination';
import { WishButton as WishButtonComponent } from '@/components/buttons/wishButton';

import styles from './ProductSectionMo.module.scss';

type ProductType = 'gear' | 'apparel';

interface Category {
  id: number;
  title: string;
  description: string;
  image: string;
}

interface Product {
  id: number;
  titleKr: string;
  titleEn: string;
  price: string;
  image: string;
  count: string;
  categoryId: number;
}

interface ProductData {
  type: ProductType;
  categories: Category[];
  products: Product[];
}

const productData: ProductData[] = [
  {
    type: 'gear',
    categories: [
      {
        id: 1,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/mo-product-cate-01.png',
      },
      {
        id: 2,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/mo-product-cate-02.png',
      },
    ],
    products: [
      {
        id: 1,
        titleKr: '그레이 폴딩 체어',
        titleEn: 'Gray Folding Chair',
        price: '226,000',
        image: '/@dummy/img/main/product-01.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 2,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-02.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 3,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-03.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 4,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-01.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 5,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-02.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 6,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-03.png',
        count: '100',
        categoryId: 1,
      },
      {
        id: 1,
        titleKr: '그레이 폴딩 체어',
        titleEn: 'Gray Folding Chair',
        price: '226,000',
        image: '/@dummy/img/main/product-03.png',
        count: '100',
        categoryId: 2,
      },
      {
        id: 2,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-01.png',
        count: '100',
        categoryId: 2,
      },
      {
        id: 3,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        count: '100',
        image: '/@dummy/img/main/product-02.png',
        categoryId: 2,
      },
      {
        id: 4,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-03.png',
        count: '100',
        categoryId: 2,
      },
      {
        id: 5,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-01.png',
        count: '100',
        categoryId: 2,
      },
      {
        id: 6,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-02.png',
        count: '100',
        categoryId: 2,
      },
    ],
  },
  {
    type: 'apparel',
    categories: [
      {
        id: 3,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/mo-product-cate-03.png',
      },
      {
        id: 4,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/mo-product-cate-04.png',
      },
    ],
    products: [
      {
        id: 1,
        titleKr: '그레이 폴딩 체어',
        titleEn: 'Gray Folding Chair',
        price: '226,000',
        image: '/@dummy/img/main/product-04.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 2,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-05.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 3,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-06.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 4,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-04.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 5,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-05.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 6,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-06.png',
        count: '100',
        categoryId: 3,
      },
      {
        id: 1,
        titleKr: '그레이 폴딩 체어',
        titleEn: 'Gray Folding Chair',
        price: '226,000',
        image: '/@dummy/img/main/product-06.png',
        count: '100',
        categoryId: 4,
      },
      {
        id: 2,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-04.png',
        count: '100',
        categoryId: 4,
      },
      {
        id: 3,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-05.png',
        count: '100',
        categoryId: 4,
      },
      {
        id: 4,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-06.png',
        count: '100',
        categoryId: 4,
      },
      {
        id: 5,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-04.png',
        count: '100',
        categoryId: 4,
      },
      {
        id: 6,
        titleKr: '블랙 브라우니 테이블',
        titleEn: 'Black Brownie Table',
        price: '226,000',
        image: '/@dummy/img/main/product-05.png',
        count: '100',
        categoryId: 4,
      },
    ],
  },
];

const ProductSection = () => {
  const sectionRefs = useRef<
    Record<ProductType, React.RefObject<HTMLDivElement | null>>
  >({
    gear: useRef(null),
    apparel: useRef(null),
  });

  const [activeIndexes, setActiveIndexes] = useState({
    gear: 0,
    apparel: 0,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const ref = sectionRefs.current.gear.current;
      if (!ref) return;
      const productList = ref.querySelector(`.${styles['product-list']}`);
      if (!productList) return;

      gsap.fromTo(
        productList,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [activeIndexes.gear]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const ref = sectionRefs.current.apparel.current;
      if (!ref) return;
      const productList = ref.querySelector(`.${styles['product-list']}`);
      if (!productList) return;

      gsap.fromTo(
        productList,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      );
    });

    return () => {
      ctx.revert();
    };
  }, [activeIndexes.apparel]);

  return (
    <div className={styles['product-section']}>
      {productData.map(({ type, categories, products }) => {
        const activeIndex = activeIndexes[type];
        const activeCategory = categories[activeIndex];
        const filteredProducts = products.filter(
          e => e.categoryId === activeCategory.id,
        );

        return (
          <div
            key={type}
            ref={sectionRefs.current[type]}
            className={styles[type]}
          >
            <div className={styles['section-title']}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </div>
            <div className={styles.inner}>
              <Swiper
                modules={[Pagination]}
                pagination={{
                  clickable: true,
                  renderBullet: renderCustomBullet,
                }}
                onSlideChange={swiper => {
                  setActiveIndexes(prev => ({
                    ...prev,
                    [type]: swiper.activeIndex,
                  }));
                }}
                className={styles.swiper}
              >
                {categories.map((category, index) => (
                  <SwiperSlide key={index} className={styles['category-item']}>
                    <Image
                      src={category.image}
                      alt={category.title}
                      width={700}
                      height={475}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className={styles['product-list']}>
                {filteredProducts.map((product, index) => (
                  <article key={index} className={styles['product-item']}>
                    <Link href="/" className={styles.anchor}>
                      <figure className={styles.thumbnail}>
                        <Image
                          src={product.image}
                          alt={product.titleEn}
                          width={152}
                          height={152}
                        />
                      </figure>
                      <div className={styles.content}>
                        <div className={styles.name}>
                          <div className={styles['name-en']}>
                            {product.titleEn}
                          </div>
                          <div className={styles['name-kr']}>
                            {product.titleKr}
                          </div>
                        </div>
                        <div className={styles.price}>{product.price}</div>
                      </div>
                    </Link>
                    <WishButtonComponent className={styles['wish-button']}>
                      {product.count}
                    </WishButtonComponent>
                  </article>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductSection;
