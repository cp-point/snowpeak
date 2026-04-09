'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { Tabs } from '@/components/tabs';
import { TabsContent } from '@/components/tabs/TabsContent.ui';
import { TabsList } from '@/components/tabs/TabsList.ui';
import { TabsTrigger } from '@/components/tabs/TabsTrigger.ui';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './SidebarLayout.module.scss';

import type { ReactNode } from 'react';
import type { SwiperClass } from 'swiper/react';

const mypageMenus = [
  {
    label: '주문 결제 정보',
    value: 'orders',
    path: '/mypage/orders',
    href: '/mypage/orders',
  },
  {
    label: '필드 이벤트 참여 내역',
    value: 'events',
    path: '/mypage/field-events',
    href: '/mypage/field-events',
  },
  {
    label: '유저 서비스',
    value: 'service',
    path: '/mypage/customer-service',
    href: '/mypage/customer-service/as-inquiry',
  },
  {
    label: '나의 혜택',
    value: 'benefits',
    path: '/mypage/benefits',
    href: '/mypage/benefits',
  },
  {
    label: '회원 정보 관리',
    value: 'account',
    path: '/mypage/account',
    href: '/mypage/account/verify',
  },
  {
    label: '회원 탈퇴',
    value: 'withdraw',
    path: '/mypage/withdraw',
    href: '	/mypage/withdraw/verify',
  },
];

const getTabValueFromPath = (pathname: string): string => {
  if (pathname.includes('/orders')) return 'orders';
  if (pathname.includes('/field-events')) return 'events';
  if (pathname.includes('/customer-service')) return 'service';
  if (pathname.includes('/benefits')) return 'benefits';
  if (pathname.includes('/withdraw')) return 'withdraw';
  if (pathname.includes('/account')) return 'account';
  return '';
};

interface SidebarLayoutProps {
  showTabs?: boolean;
  children: ReactNode;
}

export const SidebarLayout = ({
  showTabs = false,
  children,
}: SidebarLayoutProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const isPc = useBreakpoint('pc');
  const swiperRef = useRef<SwiperClass>(null);

  const [currentTab, setCurrentTab] = useState('');

  useEffect(() => {
    const tab = getTabValueFromPath(pathname);

    setCurrentTab(tab);
  }, [pathname]);

  return (
    <Main>
      <MainContainer>
        <div className={styles['sidebar-wrap']}>
          {isPc ? (
            <>
              <div className={clsx(styles.left, styles.sticky)}>
                <div className={styles['sidebar-content']}>
                  <h2 className={styles.title}>마이 페이지</h2>
                  <ul className={styles['sidebar-menu']}>
                    {mypageMenus.map((item, idx) => (
                      <li
                        key={item.label}
                        className={clsx(
                          styles.item,
                          pathname.includes(item.path) && styles.active,
                        )}
                      >
                        <Link
                          href={item.href}
                          className={clsx(styles[`item${String(idx + 1)}`])}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className={styles['cs-area']}>
                    <span className={styles['cs-title']}>고객센터</span>
                    <span className={styles['cs-desc']}>1661-1958</span>
                    <div className={styles['cs-time']}>
                      <p>문의시간 / 10:00 ~ 17:00</p>
                      <p>토, 일, 공휴일 휴무</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.right}>{children}</div>
            </>
          ) : (
            <>
              {showTabs ? (
                <Tabs value={currentTab}>
                  <TabsList className={styles['tab-list']}>
                    <Swiper
                      freeMode
                      allowTouchMove
                      slidesPerView="auto"
                      spaceBetween={40}
                      className={clsx(
                        styles.scroller,
                        styles['mob-sidebar-list'],
                      )}
                      modules={[FreeMode, Pagination]}
                      onSwiper={swiper => (swiperRef.current = swiper)}
                    >
                      {mypageMenus.map(tab => (
                        <SwiperSlide key={tab.value} className={styles.slide}>
                          <TabsTrigger
                            value={tab.value}
                            className={styles['tab-trigger']}
                            onClick={() => {
                              router.push(tab.href);
                            }}
                          >
                            {tab.label}
                          </TabsTrigger>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </TabsList>
                  {mypageMenus.map(tab => (
                    <TabsContent key={tab.value} value={tab.value}>
                      {children}
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <div className={styles.mobileOnly}>{children}</div>
              )}
            </>
          )}
        </div>
      </MainContainer>
    </Main>
  );
};

export default SidebarLayout;
