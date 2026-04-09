import clsx from 'clsx';

import { PageLoadingWrapper } from '@/layouts/pageLoading';
import { QuickMenu } from '@/layouts/quickMenu';
import { MediaQueryProvider } from '@/libs/mediaQuery';
import { ToastContainer } from '@/libs/reactToastify';

import { Wrapper } from '../wrapper';
import styles from './RootLayout.module.scss';

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

interface RootProviderProps {
  children?: ReactNode;
}

export const RootProvider = ({ children }: RootProviderProps) => {
  return (
    <MediaQueryProvider>
      {children}
      <ToastContainer />
      <QuickMenu />
    </MediaQueryProvider>
  );
};

export const metadata: Metadata = {
  title: '스노우피크',
  description:
    'Since 1958, Snow Peak has made Japanese-designed, lifetime-guaranteed camping gear and apparel that create restorative experiences in nature. Free shipping on orders $200+.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const RootLayout = ({ children }: { children: ReactNode }) => {
  const classNames = clsx(styles['root-layout']);

  return (
    <html
      lang="ko" // cursor IDE 사용시 loacatorjs 확장프로그램으로 인해 하이드레이션 오류로 인해 설정
      data-locator-target="cursor://file/${projectPath}${filePath}:${line}:${column}"
      className={classNames}
    >
      <body>
        <Wrapper>
          <RootProvider>
            {children}
            <PageLoadingWrapper />
          </RootProvider>
        </Wrapper>
      </body>
    </html>
  );
};
