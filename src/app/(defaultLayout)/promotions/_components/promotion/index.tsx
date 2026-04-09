import { PromotionList } from '@/app/(defaultLayout)/promotions/_components/promotionList';
import { MoreButton } from '@/components/buttons/moreButton';
import { EmptyPlaceholder } from '@/components/placeholder/emptyPlaceholder';
import { EmptyPlaceholderDescription } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderDescription.ui';
import { EmptyPlaceholderWarningIcon } from '@/components/placeholder/emptyPlaceholder/EmptyPlaceholderWarningIcon.ui';

import styles from './Promotion.module.scss';

import type { PromotionItem } from '@/app/(defaultLayout)/promotions/_components/promotionList';

const data: PromotionItem[] = [
  {
    id: '1',
    imgUrl: '/@dummy/img/promotion-banner.jpg',
    href: '#',
    type: 'gear',
  },
  {
    id: '2',
    imgUrl: '/@dummy/img/promotion-banner-2.jpg',
    href: '#',
    type: 'apparel',
  },
  {
    id: '3',
    imgUrl: '/@dummy/img/promotion-banner.jpg',
    href: '#',
    type: 'gear',
  },
  {
    id: '4',
    imgUrl: '/@dummy/img/promotion-banner-2.jpg',
    href: '#',
    type: 'apparel',
  },
  {
    id: '5',
    imgUrl: '/@dummy/img/promotion-banner.jpg',
    href: '#',
    type: 'gear',
  },
  {
    id: '6',
    imgUrl: '/@dummy/img/promotion-banner-2.jpg',
    href: '#',
    type: 'apparel',
  },
  {
    id: '7',
    imgUrl: '/@dummy/img/promotion-banner.jpg',
    href: '#',
    type: 'gear',
  },
  {
    id: '8',
    imgUrl: '/@dummy/img/promotion-banner-2.jpg',
    href: '#',
    type: 'apparel',
  },
];

export const Promotion = () => {
  return data.length > 0 ? (
    <>
      <PromotionList data={data} />
      <div className={styles.action}>
        <MoreButton />
      </div>
    </>
  ) : (
    <EmptyPlaceholder>
      <EmptyPlaceholderWarningIcon />
      <EmptyPlaceholderDescription>
        등록된 기획전이 없습니다.
      </EmptyPlaceholderDescription>
    </EmptyPlaceholder>
  );
};
