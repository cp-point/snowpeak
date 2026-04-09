import { List } from '@/components/typography/list';
import { ListItem } from '@/components/typography/list/ListItem.ui';

import styles from './CartExplainList.module.scss';

export const CartExplainList = () => {
  return (
    <List type="hyphen" color="700" className={styles['cart-explain-list']}>
      <ListItem>- 상품이 품절되는 경우 주문이 불가할 수 있습니다.</ListItem>
      <ListItem>- 2건 이상 주문 시 합배송 될 수 있습니다.</ListItem>
      <ListItem>
        - 택배사의 정책 변경으로 인하여 부피, 무게가 수거 기준을 초과하는 대형
        상품은 대형화물 전문배송업체(경동택배)로 배송됩니다.
      </ListItem>
      <ListItem>
        - 대형 상품은 교환 환불 시 배송비가 상이하며, 각 제품 별 상세 페이지를
        확인해 주세요.
      </ListItem>
    </List>
  );
};
