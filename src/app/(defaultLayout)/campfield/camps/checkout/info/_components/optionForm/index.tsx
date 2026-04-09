'use client';

import { useState } from 'react';

import { OptionList } from '@/app/(defaultLayout)/campfield/camps/checkout/info/_components/optionList';
import { CampfieldContentHeader } from '@/features/campfield/campfieldContentHeader';
import { CampfieldContentHeaderHeading } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderHeading.ui';
import { CampfieldContentHeaderLeft } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderLeft.ui';
import { CampfieldContentHeaderRight } from '@/features/campfield/campfieldContentHeader/CampfieldContentHeaderRight.ui';
import { IconButton } from '@/components/buttons/iconButton';
import { MinusIcon, PlusIcon } from '@/components/icons';

import styles from './OptionForm.module.scss';

const optionListData = [
  {
    id: 1,
    image: '/@dummy/img/campfield-product.jpg',
    title:
      '조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) 조식 서비스 (어른) ',
    option:
      '토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스, 토스트, 스크램블 에그, 오렌지 주스',
    price:
      '100,000원 / 12314234123412534592345092384056928340698540960239450215942385043985032945023960936052395345일',
    hasDetail: true,
  },
  {
    id: 2,
    image: '/@dummy/img/campfield-product.jpg',
    title: '조식 서비스 (어른)',
    option: '토스트, 스크램블 에그, 오렌지 주스',
    price: '100,000원 / 1일',
    hasDetail: false,
  },
];

export const OptionForm = () => {
  const [isOpenOptionList, setIsOpenOptionList] = useState(true);

  return (
    <>
      <CampfieldContentHeader className={styles['content-header']}>
        <CampfieldContentHeaderLeft>
          <CampfieldContentHeaderHeading>
            옵션 신청
          </CampfieldContentHeaderHeading>
        </CampfieldContentHeaderLeft>
        <CampfieldContentHeaderRight>
          <IconButton
            onClick={() => {
              setIsOpenOptionList(!isOpenOptionList);
            }}
            className={styles['option-list-button']}
          >
            {isOpenOptionList ? <MinusIcon /> : <PlusIcon />}
          </IconButton>
        </CampfieldContentHeaderRight>
      </CampfieldContentHeader>
      {isOpenOptionList && (
        <>
          <p className={styles.desc}>
            옵션은 표시된 기준 단위로 신청되며, <br className="visible-mob" />
            숙박 기간을 고려해 수량을 선택해 주세요.
          </p>
          <OptionList data={optionListData} />
        </>
      )}
    </>
  );
};
