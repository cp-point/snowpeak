'use client';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';

import styles from './layout.module.scss';

import type { ReactNode } from 'react';

const LoginLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Main>
      <MainContainer maxWidth="48rem" className={styles.main}>
        <div className={styles['member-container']}>
          <div className={styles['member-box']}>{children}</div>
        </div>
      </MainContainer>
    </Main>
  );
};

export default LoginLayout;
