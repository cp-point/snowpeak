import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';

import styles from './page.module.scss';
import { CafeDiningBoard } from './_components/cafeDiningBoard';
import { CafeDiningContent } from './_components/cafeDiningContent';
import { CafeDiningIntro } from './_components/cafeDiningIntro';

const breadcrumbData = [
  { id: 'Home', label: 'Home', href: '/' },
  { id: 'Cafe&Dining', label: 'Cafe&Dining', href: '/cafe-dining' },
];

const CafeDining = () => {
  return (
    <Main>
      <TopAreaBreadcrumb data={breadcrumbData} className={styles.breadcrumb} />
      <CafeDiningIntro />
      <MainContainer>
        <CafeDiningContent />
        <CafeDiningBoard />
      </MainContainer>
    </Main>
  );
};

export default CafeDining;
