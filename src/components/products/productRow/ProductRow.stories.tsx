import { ProductRow } from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Products/ProductRow',
  component: ProductRow,
  tags: ['autodocs'],
  args: {
    style: {
      maxWidth: '800px',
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
} satisfies Meta<typeof ProductRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;
