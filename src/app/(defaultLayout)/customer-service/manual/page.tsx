'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

import { ManualBoardList } from '@/app/(defaultLayout)/customer-service/manual/_components/manualBoardList';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { ContentHeaderRight } from '@/layouts/contentHeader/ContentHeaderRight.ui';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import { CustomerLayout } from '@/features/customerService/customerLayout';
import { CustomerLayoutContentArea } from '@/features/customerService/customerLayout/CustomerLayoutContentArea.ui';
import { CustomerLayoutSubTitle } from '@/features/customerService/customerLayout/CustomerLayoutSubTitle.ui';
import { CustomerLayoutTitle } from '@/features/customerService/customerLayout/CustomerLayoutTitle.ui';
import { CustomerLayoutTitleArea } from '@/features/customerService/customerLayout/CustomerLayoutTitleArea.ui';
import { SearchIcon } from '@/components/icons';
import { SearchBox } from '@/components/inputs/searchBox';
import { Pagination } from '@/components/pagination';
import { TabScroller } from '@/components/scrollers/tabScroller';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './page.module.scss';

const tabs = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'product',
    label: '구매한 제품',
  },
  {
    id: 'tent',
    label: '텐트&타프',
  },
  {
    id: 'utensils',
    label: '식기&쿠커',
  },
  {
    id: 'stove',
    label: '스토브&랜턴',
  },
  {
    id: 'table',
    label: '테이블&체어',
  },
  {
    id: 'igt',
    label: 'IGT',
  },
  {
    id: 'bedding',
    label: '침낭&침구류',
  },
  {
    id: 'fieldGear',
    label: '필드기어&수납가방',
  },
  {
    id: 'bbq',
    label: '화로&BBQ',
  },
  {
    id: 'etc',
    label: '기타',
  },
];

const boardItems = [
  {
    id: '111',
    number: 111,
    category: '스토브&랜턴',
    name: '기가파워랜턴HL',
    downloadUrl: '/',
    productNumber: 'ES-821',
  },
  {
    id: '222',
    number: 222,
    category: '스토브&랜턴',
    name: '기가파워랜턴HL',
    downloadUrl: '/',
    productNumber: 'ES-821',
  },
  {
    id: '333',
    number: 333,
    category: '스토브&랜턴',
    name: '기가파워랜턴HL',
    downloadUrl: '/',
    productNumber: 'ES-821',
  },
];

const ManualPage = () => {
  const isPc = useBreakpoint('pc');
  const [isOpenSearchBox, setIsOpenSearchBox] = useState(false);

  useEffect(() => {
    if (isPc && isOpenSearchBox) {
      setIsOpenSearchBox(false);
    }
  }, [isOpenSearchBox, isPc]);

  return (
    <Main>
      <TopArea>
        <TopAreaBreadcrumb
          data={[
            { id: 'Home', label: 'Home', href: '/' },
            {
              id: 'userService',
              label: '유저 서비스',
              href: '/customer-service',
            },
            {
              id: 'manual',
              label: '취급설명서 다운로드',
              href: '/customer-service/manual',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="140rem">
        <CustomerLayout>
          <CustomerLayoutTitleArea className="visible-pc">
            <CustomerLayoutTitle>
              취급설명서
              <br />
              다운로드
            </CustomerLayoutTitle>
            <CustomerLayoutSubTitle>
              기어 제품의 사용법을
              <br />
              확인하실 수 있습니다.
            </CustomerLayoutSubTitle>
          </CustomerLayoutTitleArea>
          <CustomerLayoutContentArea>
            <p className={clsx(styles.description, 'visible-pc')}>
              올바른 사용방법과 일상점검, 조정 방법 및 품질 보증에 관한 사항
              등을 안내하며,
              <br /> <strong>제품 구입 시 함께 제공되는 설명서</strong>입니다.
              <br /> 취급설명서 PDF를 다운로드하여 확인할 수 있습니다.
              <br /> 기어에 관한 추가 정보는 카탈로그 등을 통해 확인 가능합니다.
            </p>
            <div className={styles['page-header']}>
              <div className={styles['page-header-right']}>
                <SearchBox
                  placeholder="제품명 또는 모델명을 입력해 주세요."
                  style={{ width: '33rem' }}
                />
              </div>
            </div>
            {isOpenSearchBox && (
              <SearchBox
                variant="underline"
                placeholder="제품명 또는 모델명을 입력해 주세요."
                className={styles['search-box']}
                onSearch={() => {
                  setIsOpenSearchBox(false);
                }}
              />
            )}
            {!isOpenSearchBox && (
              <ContentHeader className={styles['content-header']}>
                <ContentHeaderLeft className={styles['content-header-left']}>
                  <TabScroller slides={tabs} />
                </ContentHeaderLeft>
                {!isPc && (
                  <ContentHeaderRight
                    className={styles['content-header-right']}
                  >
                    <button
                      className={styles['search-icon-button']}
                      onClick={() => {
                        setIsOpenSearchBox(prev => !prev);
                      }}
                    >
                      <SearchIcon />
                    </button>
                  </ContentHeaderRight>
                )}
              </ContentHeader>
            )}
            <span className={styles.result}>
              총&nbsp;<strong>2</strong>건
            </span>
            <ManualBoardList items={boardItems} />
            <Pagination
              pages={isPc ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [1, 2, 3, 4, 5]}
              currentPage={1}
              className={styles.pagination}
            />
          </CustomerLayoutContentArea>
        </CustomerLayout>
      </MainContainer>
    </Main>
  );
};

export default ManualPage;
