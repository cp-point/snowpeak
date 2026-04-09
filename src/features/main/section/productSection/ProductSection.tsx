'use client';

import { useBreakpoint } from '@/libs/mediaQuery';

import ProductSectionMo from './variants/ProductSectionMo';
import ProductSectionPc from './variants/ProductSectionPc';

const ProductSection = () => {
  const isPc = useBreakpoint('pc');
  if (isPc === null) return null;

  return <div>{isPc ? <ProductSectionPc /> : <ProductSectionMo />}</div>;
};

export default ProductSection;
