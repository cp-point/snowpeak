'use client';

import { CafeDiningCategory } from '@/app/(defaultLayout)/cafe-dining/[id]/_components/cafeDiningCategory';
import { CafeDiningMenuList } from '@/app/(defaultLayout)/cafe-dining/[id]/_components/cafeDiningMenuList';
import { ContentHeader } from '@/layouts/contentHeader';
import { ContentHeaderLeft } from '@/layouts/contentHeader/ContentHeaderLeft.ui';
import { MoreButton } from '@/components/buttons/moreButton';
import { Heading } from '@/components/typography/heading';

import styles from './CafeDiningMenu.module.scss';

const menus = [
  { id: '전체', label: '전체' },
  { id: 'Signature', label: 'Signature' },
  { id: 'Season', label: 'Season' },
];

const menuList = [
  {
    id: '1',
    src: '/@dummy/img/cafe-dining-menu-1.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: true,
  },
  {
    id: '2',
    src: '/@dummy/img/cafe-dining-menu-2.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: false,
  },
  {
    id: '3',
    src: '/@dummy/img/cafe-dining-menu-1.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: false,
  },
  {
    id: '4',
    src: '/@dummy/img/cafe-dining-menu-2.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: false,
  },
  {
    id: '5',
    src: '/@dummy/img/cafe-dining-menu-2.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: false,
  },
  {
    id: '6',
    src: '/@dummy/img/cafe-dining-menu-1.jpg',
    title: '링귀니 크랩 로제 파스타',
    description: '바삭 고소한 소프트크랩이 통째로 올라간 로제 파스타',
    hasDetail: false,
  },
];

export const CafeDiningMenu = () => {
  return (
    <>
      <ContentHeader className={styles['content-header']}>
        <ContentHeaderLeft>
          <Heading size={3}>전체 메뉴</Heading>
        </ContentHeaderLeft>
      </ContentHeader>
      <CafeDiningCategory
        slides={menus}
        onActiveIndexChange={index => {
          console.log(index);
        }}
      />
      <CafeDiningMenuList data={menuList} />
      <div className={styles.actions}>
        <MoreButton color="black" className={styles['more-button']} />
      </div>
    </>
  );
};
