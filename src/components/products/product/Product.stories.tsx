import { Product } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Products/Product',
  component: Product,
  tags: ['autodocs'],
  args: {
    style: {
      maxWidth: '326px',
      width: '100%',
    },
    data: {
      id: '1',
      interestYn: false,
      line: '아이보리라인',
      name: '마이테이블 상품명',
      href: '/',
      imgSrc: '/@dummy/img/product.png',
      recommendation: '“컴팩트한 제품으로 소형차에서도 수납하기 좋아요.”',
      flags: ['신상품', '설봉제', 'COLLABO', 'SALE', 'LIMITED', '매장전용'],
      colors: ['#000', 'red', '#56574b'],
      regularPrice: '226,000',
      discountRate: '10%',
      discountPrice: '198,000',
      type: '일시 품절',
      count: '100',
    },
  },
} satisfies Meta<typeof Product>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const ProductType = {
  render: ({ data, style }) => {
    return (
      <>
        <h2>일반상품</h2>
        <Product
          style={style}
          data={{
            ...data,
            imgSrc: '/img/product/general-thumbnail.webp',
          }}
        />
        <h2>장바구니상품</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/cart-thumbnail.webp' }}
        />
        <h2>사내판매</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/staff-thumbnail.webp' }}
        />
        <h2>포인트전용</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/point-thumbnail.webp' }}
        />
        <h2>증정품</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/gift-thumbnail.webp' }}
        />
        <h2>업체납품</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/vendor-thumbnail.webp' }}
        />
        <h2>티켓</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/ticket-thumbnail.webp' }}
        />
        <h2>택배비</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/delivery-thumbnail.webp' }}
        />
        <h2>성인인증상품</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/adult-thumbnail.webp' }}
        />
        <h2>기타</h2>
        <Product
          style={style}
          data={{ ...data, imgSrc: '/img/product/other-thumbnail.webp' }}
        />
      </>
    );
  },
} satisfies Story;
