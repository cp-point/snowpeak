import { PartnerItem } from '@/app/(defaultLayout)/campfield/partners/_components/partnerItem';
import { MoreButton } from '@/components/buttons/moreButton';

import styles from './PartnerList.module.scss';

import type { PartnerItemData } from '@/app/(defaultLayout)/campfield/partners/_components/partnerItem';

export interface PartnerListProps {
  partners: PartnerItemData[];
}

export const PartnerList = ({ partners }: PartnerListProps) => {
  return (
    <>
      <div className={styles['partner-list-wrap']}>
        {partners.map(item => (
          <PartnerItem data={item} key={item.id} />
        ))}
      </div>
      <div className={styles['btn-group']}>
        <MoreButton size="large" color="black" />
      </div>
    </>
  );
};
