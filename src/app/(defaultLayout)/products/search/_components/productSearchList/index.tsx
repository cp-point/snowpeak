import { ProductList } from '@/components/list/productList';
import { ProductListItem } from '@/components/list/productList/ProductListItem.ui';
import { Product } from '@/components/products/product';

import type { ProductData } from '@/components/products/product';

export interface ProductSearchListProps {
  data: ProductData[];
}

export const ProductSearchList = ({ data }: ProductSearchListProps) => {
  return (
    <ProductList>
      {data.map(product => (
        <ProductListItem key={product.id}>
          <Product data={product} />
        </ProductListItem>
      ))}
    </ProductList>
  );
};
