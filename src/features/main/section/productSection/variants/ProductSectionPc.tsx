'use client';

import { Component, useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import Masonry from 'react-masonry-component';

import { WishButton as WishButtonComponent } from '@/components/buttons/wishButton';
import { LongArrow } from '@/components/icons';

import styles from './ProductSectionPc.module.scss';

import type { MasonryPropTypes } from 'react-masonry-component';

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
        image: '/@dummy/img/main/product-cate-01.png',
      },
      {
        id: 2,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/product-cate-02.png',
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
        image: '/@dummy/img/main/product-cate-03.png',
      },
      {
        id: 4,
        title: '자연에서의 완벽한 씬',
        description: '만천의 별이 빛나는 하늘 아래서 잠을 청합니다.',
        image: '/@dummy/img/main/product-cate-04.png',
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
const titleText = {
  gear: 'Gear',
  apparel: 'Apparel',
};

const ProductSectionPc = () => {
  const masonryRefs = useRef<
    Record<ProductType, React.RefObject<Component<MasonryPropTypes> | null>>
  >({
    gear: useRef(null),
    apparel: useRef(null),
  });
  const productListRefs = useRef<
    Record<ProductType, React.RefObject<HTMLDivElement | null>>
  >({
    gear: useRef(null),
    apparel: useRef(null),
  });

  const [activeCate, setActiveCate] = useState<'gear' | 'apparel'>('gear');
  const [activeGroup, setActiveGroup] = useState({
    gear: 1,
    apparel: 3,
  });

  const performMasonryLayout = useCallback((types?: ProductType[]) => {
    const targetTypes = types ?? (['gear', 'apparel'] as ProductType[]);

    targetTypes.forEach(type => {
      const ref = masonryRefs.current[type].current;
      if (ref && 'performLayout' in ref) {
        (ref as { performLayout: () => void }).performLayout();
      }
    });
  }, []);

  const toggleActiveGroup = (type: 'gear' | 'apparel') => {
    const target = productData.find(item => item.type === type);
    if (!target) return;

    const currentId = activeGroup[type];
    const nextId = target.categories.find(cat => cat.id !== currentId)?.id;
    if (!nextId) return;

    setActiveGroup(prev => ({
      ...prev,
      [type]: nextId,
    }));
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      performMasonryLayout();
    }, 600);

    return () => {
      clearTimeout(timeout);
    };
  }, [activeCate, activeGroup, performMasonryLayout]);

  useEffect(() => {
    const handleResize = () => {
      const timeout = setTimeout(() => {
        performMasonryLayout();
      }, 600);

      return () => {
        clearTimeout(timeout);
      };
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [performMasonryLayout]);

  useEffect(() => {
    const targetTypes = ['gear', 'apparel'] as const;

    targetTypes.forEach(type => {
      const ref = productListRefs.current[type].current;
      if (ref) ref.scrollTo({ top: 0 });
    });
  }, [activeGroup]);

  return (
    <div className={styles['product-section']}>
      <div className={styles.inner}>
        <div className={styles.wrapper}>
          {productData.map(item => (
            <div
              key={item.type}
              className={clsx(
                styles.category,
                styles[item.type],
                activeCate === item.type && styles['is-active-cate'],
              )}
            >
              <button
                type="button"
                className={styles['cate-title']}
                onClick={() => {
                  setActiveCate(item.type);
                }}
              >
                <div className={styles['title-inner']}>
                  {titleText[item.type]} <LongArrow size="44" />
                </div>
              </button>
              <div className={styles['cate-content']}>
                <div className={styles['group-list']}>
                  {item.categories.map(cate => (
                    <button
                      key={cate.id}
                      className={clsx(
                        styles['group-item'],
                        activeGroup[item.type] === cate.id &&
                          styles['is-active-group'],
                      )}
                      onClick={() => {
                        setActiveGroup(prev => ({
                          ...prev,
                          [item.type]: cate.id,
                        }));
                        setActiveCate(item.type);
                      }}
                    >
                      <div className={styles['img-wrap']}>
                        <Image
                          src={cate.image}
                          alt=""
                          width={700}
                          height={700}
                        />
                      </div>
                      <div className={styles['text-wrap']}>
                        <div className={styles.title}>{cate.title}</div>
                        <div className={styles.description}>
                          {cate.description}
                        </div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    className={styles['arrow-wrap']}
                    onClick={() => {
                      toggleActiveGroup(item.type);
                    }}
                  >
                    <LongArrow size="31" />
                    <LongArrow size="31" />
                  </button>
                </div>
                <div
                  ref={productListRefs.current[item.type]}
                  className={styles['product-list']}
                >
                  <Masonry
                    ref={masonryRefs.current[item.type]}
                    disableImagesLoaded={true}
                    className={styles['masonry-container']}
                    options={{
                      transitionDuration: 0,
                      itemSelector: `.${styles['product-item']}`,
                      columnWidth: `.${styles['grid-sizer']}`,
                      gutter: 30,
                    }}
                  >
                    <div className={styles['grid-sizer']}></div>
                    {item.products.map((product, index) => (
                      <article
                        key={index}
                        className={styles['product-item']}
                        style={{
                          display:
                            product.categoryId === activeGroup[item.type]
                              ? 'block'
                              : 'none',
                        }}
                      >
                        <Link href="/" className={styles.anchor}>
                          <figure className={styles.thumbnail}>
                            <Image
                              src={product.image}
                              alt=""
                              width={540}
                              height={540}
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
                              <div className={styles.price}>
                                {product.price}
                              </div>
                            </div>
                          </div>
                        </Link>
                        <WishButtonComponent className={styles['wish-button']}>
                          {product.count}
                        </WishButtonComponent>
                      </article>
                    ))}
                  </Masonry>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductSectionPc;
