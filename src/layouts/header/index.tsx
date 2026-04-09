'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import {
  BackIcon,
  CartIcon,
  CloseIcon,
  Logo,
  MenuIcon,
} from '@/components/icons';
import { useScrollDirection } from '@/libs/hooks';
import { useIsomorphicLayoutEffect } from '@/libs/hooks/useIsomorphicLayoutEffect';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './Header.module.scss';
import {
  // LoyalEngagemet,
  // SeolbongjeIcon,
  // SpecialMeetingIcon,
  // SpwIcon,
  SpwWhiteIcon,
  // StarterCampIcon,
} from './Emblem.ui';
import {
  BrandText,
  CafeDiningText,
  CamfieldText,
  FieldEventText,
  JoinText,
  LoginText,
  // LogoutText,
  // MypageText,
  ShopText,
} from './MenuText.ui';

import type { ComponentPropsWithRef, MouseEvent } from 'react';

const routeConfig = [
  { path: '/login', title: '' },
  { path: '/signup', title: '' },
  { path: '/mypage', title: '마이페이지' },
  { path: '/cart', title: '장바구니' },
  { path: '/products/', title: '' },
  { path: '/products/gear', title: 'Gear' },
  { path: '/products/apparel', title: 'Apparel' },
  { path: '/products/search', title: '검색결과' },
  { path: '/catalog', title: '카달로그' },
  { path: '/checkout', title: '주문결제' },
  { path: '/field-events/starter-camp', title: '스타터 캠프' },
  { path: '/field-events/snowpeak-way', title: '스노우피크 웨이' },
  {
    path: '/field-events/snowpeak-way-premium',
    title: '스노우피크 웨이 프리미엄',
  },
  { path: '/field-events/seolbongje', title: '설봉제' },
  { path: '/field-events/loyal-engagement', title: '로열 인게이지먼트' },
  { path: '/field-events/special-meeting', title: '스페셜 미팅' },
  { path: '/field-events/special-meeting', title: '스페셜 미팅' },
  { path: '/promotions', title: '기획전' },
  { path: '/brand/our-way', title: '우리가 걷는 길' },
  { path: '/brand/history', title: '걸어온 길' },
  { path: '/brand/philosophy', title: '유의식주동' },
  { path: '/brand/products', title: '제품 철학' },
  { path: '/brand/point', title: '회원 포인트 제도' },
  { path: '/campfield', title: '캠프필드 소개' },
  { path: '/campfield/accommodation', title: '캠프필드 숙박 유형' },
  { path: '/campfield/camps', title: '캠프필드 예약' },
  { path: '/campfield/snowpeak-go', title: 'Snow Peak GO' },
  { path: '/campfield/partners', title: '제휴 캠핑장' },
  { path: '/cafe-dining', title: 'Cafe&Dining' },
  { path: '/company/ceo-message', title: 'CEO 인사말' },
  { path: '/company/location', title: '회사 위치' },
  { path: '/company/history', title: '연혁' },
  { path: '/company/csv', title: 'CSV 공유가치창출' },
  { path: '/company/recruit', title: '인재 채용' },
  { path: '/store', title: '매장안내' },
  { path: '/store/franchise', title: '매장 개설 문의' },
  { path: '/customer-service', title: '영구보증' },
  { path: '/customer-service/as', title: '유저 서비스 접수' },
  { path: '/customer-service/guide', title: '제품 사용법 안내' },
  { path: '/customer-service/manual', title: '취급설명서 다운로드' },
  { path: '/customer-service/faq', title: 'FAQ' },
  { path: '/customer-service/inquiry', title: '1:1 문의' },
  { path: '/business-solution', title: 'Business Solution' },
  { path: '/business-solution/partnership', title: '제휴/견적 문의' },
  { path: '/notice', title: '공지&이벤트' },
  { path: '/events', title: '공지&이벤트' },
];

const isActiveLink = (pathname: string, href: string) => {
  return pathname === href || pathname.startsWith(href);
};

const addIsActiveLinkClassName = (pathname: string, href: string) => {
  return clsx(styles.link, isActiveLink(pathname, href) && styles['is-active']);
};

const isSubPage = (pathname: string): boolean => {
  return pathname !== '/';
};

const getPageTitle = (pathname: string): string => {
  if (!isSubPage(pathname)) {
    return '메인';
  }

  let title = '';

  routeConfig.forEach(({ path, title: routeTitle }) => {
    if (pathname.startsWith(path)) {
      title = routeTitle;
    }
  });

  return title;
};

export const Header = ({
  className,
  ...rest
}: ComponentPropsWithRef<'header'>) => {
  const { isScrollingDown, scrollY } = useScrollDirection(10);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const isPc = useBreakpoint('pc');
  const pathname = usePathname();
  const router = useRouter();
  const isMobileSubPage = !isPc && isSubPage(pathname);
  const isLoginOrSignupPage =
    (pathname.includes('login') || pathname.includes('signup')) && !isPc;
  const classNames = clsx(
    styles.header,
    {
      [styles['is-header-hidden']]: isScrollingDown && scrollY > 100,
      [styles['is-nav-open']]: isNavOpen,
    },
    className,
  );

  const openNav = () => {
    setIsNavOpen(true);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  const handleBackClick = (e: MouseEvent) => {
    e.preventDefault();

    const isInternalReferrer = document.referrer.startsWith(
      window.location.origin,
    );

    if (isInternalReferrer) {
      router.back();
    } else {
      router.push('/');
    }
  };

  useIsomorphicLayoutEffect(() => {
    if (!isPc) return;

    const header = headerRef.current;

    const mouseEnterHandler = () => {
      if (!isNavOpen) {
        openNav();
      }
    };
    const mouseLeaveHandler = () => {
      if (isNavOpen) {
        closeNav();
      }

      /* CSS GNB 제어로 인해 포커스 아웃 처리 */
      const headerAnchors = header?.querySelectorAll('a, button');
      headerAnchors?.forEach(element => {
        (element as HTMLElement).blur();
      });
    };

    header?.addEventListener('mouseenter', mouseEnterHandler);
    header?.addEventListener('mouseleave', mouseLeaveHandler);
    return () => {
      header?.removeEventListener('mouseenter', mouseEnterHandler);
      header?.removeEventListener('mouseleave', mouseLeaveHandler);
    };
  }, [isNavOpen, isPc]);

  useIsomorphicLayoutEffect(() => {
    if (!isPc) return;

    const handleResize = () => {
      closeNav();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isPc]);

  return (
    <>
      <header className={classNames} ref={headerRef} {...rest}>
        <div className={styles.inner}>
          {!(!isPc && isNavOpen) && (
            <h1 className={clsx(styles.logo, isMobileSubPage && 'hide')}>
              <Link href="/">
                <Logo style={{ fontSize: '3rem' }} />
                <span className="hide">스노우피크</span>
              </Link>
            </h1>
          )}
          {isMobileSubPage && !isNavOpen && (
            <button
              type="button"
              onClick={handleBackClick}
              className={styles['back-button']}
            >
              <BackIcon />
              <span className="hide">뒤로가기</span>
            </button>
          )}
          {isMobileSubPage && (
            <p className={styles['page-title']}>{getPageTitle(pathname)}</p>
          )}
          <nav className={styles.nav}>
            <h2 className="hide">주요 메뉴</h2>
            <div className={styles['nav-wrap']}>
              <div className={styles['nav-inner']}>
                <ul className={styles.list}>
                  <li>
                    <Link
                      href="/"
                      className={addIsActiveLinkClassName(pathname, '//')}
                      onClick={closeNav}
                    >
                      <span className="visible-mob">Brand</span>
                      <BrandText className="visible-pc" />
                    </Link>
                    <ul className={styles['sub-list']}>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          우리가 걷는 길
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          걸어온 길
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          유의식주동
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          제품 철학
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          회원 포인트 제도
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link
                      href="/products/gear"
                      className={addIsActiveLinkClassName(
                        pathname,
                        '/products',
                      )}
                      onClick={closeNav}
                    >
                      <span className="visible-mob">Shop</span>
                      <ShopText className="visible-pc" />
                    </Link>
                    <ul className={styles['sub-list']}>
                      <li>
                        <Link
                          href="/products/gear"
                          className={addIsActiveLinkClassName(
                            pathname,
                            '/products/gear',
                          )}
                          onClick={closeNav}
                        >
                          기어
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/products/gear"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          어패럴
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          카달로그
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className={addIsActiveLinkClassName(pathname, '//')}
                      onClick={closeNav}
                    >
                      <span className="visible-mob">Field Event</span>
                      <FieldEventText className="visible-pc" />
                    </Link>
                    <ul className={styles['sub-list']}>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          스타터 캠프
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          스노우피크 웨이
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          스노우피크 웨이 프리미엄
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          설봉제
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          로열 인게이지먼트
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          스페셜 미팅
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className={addIsActiveLinkClassName(pathname, '//')}
                      onClick={closeNav}
                    >
                      <span className="visible-mob">Camfield</span>
                      <CamfieldText className="visible-pc" />
                    </Link>
                    <ul className={styles['sub-list']}>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          캠프필드 소개
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          캠프필드 예약
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          스노우피크 GO
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/"
                          className={addIsActiveLinkClassName(pathname, '//')}
                          onClick={closeNav}
                        >
                          제휴 캠핑장
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className={addIsActiveLinkClassName(pathname, '//')}
                      onClick={closeNav}
                    >
                      <span className="visible-mob">Cafe&amp;Dining</span>
                      <CafeDiningText className="visible-pc" />
                    </Link>
                  </li>
                </ul>
                <ul className={styles['sub-menu']}>
                  <li>
                    <Link href="/" onClick={closeNav}>
                      회사소개
                    </Link>
                    <ul>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          CEO 인사말
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          회사 위치
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          연혁
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          CSV 공유가치창출
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          인재 채용
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/" onClick={closeNav}>
                      매장안내
                    </Link>
                    <ul>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          직영점
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          인스토어
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          샵인샵
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          엔트리샵
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          매장 개설 문의
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/" onClick={closeNav}>
                      유저서비스
                    </Link>
                    <ul>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          영구보증
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          유저 서비스 접수
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          제품 사용법 안내
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          취급설명서 다운로드
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          FAQ
                        </Link>
                      </li>
                      <li>
                        <Link href="/" onClick={closeNav}>
                          1:1 문의
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
          {!isLoginOrSignupPage && (
            <>
              {/* <Link
                href="#"
                className={clsx(styles.emblem, styles['emblem-starter-camp'])}
              >
                <StarterCampIcon />
                <span className="hide">Starter camp</span>
              </Link> */}
              {/* <Link
                href="#"
                className={clsx(styles.emblem, styles['emblem-spw'])}
              >
                <SpwIcon />
                <span className="hide">SPW</span>
              </Link> */}
              <Link
                href="#"
                className={clsx(styles.emblem, styles['emblem-spw-white'])}
              >
                <SpwWhiteIcon />
                <span className="hide">SPW</span>
              </Link>
              {/* <Link
                href="#"
                className={clsx(styles.emblem, styles['emblem-seolbongje'])}
              >
                <SeolbongjeIcon />
                <span className="hide">설봉제</span>
              </Link> */}
              {/* <Link
                href="#"
                className={clsx(
                  styles.emblem,
                  styles['emblem-loyal-engagement'],
                )}
              >
                <LoyalEngagemet />
                <span className="hide">로열 인게이지먼트</span>
              </Link> */}
              {/* <Link
                href="#"
                className={clsx(
                  styles.emblem,
                  styles['emblem-special-meeting'],
                )}
              >
                <SpecialMeetingIcon />
                <span className="hide">스페셜 미팅</span>
              </Link> */}
            </>
          )}
          {!isLoginOrSignupPage && (
            <ul className={styles['util-menu']}>
              {/* 로그인전 */}
              <li className={clsx(styles['login-menu'], 'visible-pc')}>
                <Link href="/login" onClick={closeNav}>
                  <span className="visible-mob">Login</span>
                  <LoginText className="visible-pc" />
                </Link>
              </li>
              <li className={clsx(styles['signup-menu'], 'visible-pc')}>
                <Link href="/signup" onClick={closeNav}>
                  <span className="visible-mob">Join</span>
                  <JoinText className="visible-pc" />
                </Link>
              </li>
              {/* 로그인후 */}
              {/* <li className={clsx(styles['logout-menu'], 'visible-pc')}>
                <Link href="/" className="visible-pc">
                  <LogoutText />
                </Link>
              </li>
              <li className={clsx(styles['mypage-menu'], 'visible-pc')}>
                <Link href="/" className="visible-pc">
                  <MypageText />
                </Link>
              </li> */}
              <li>
                <Link href="/cart">
                  <CartIcon className={styles['cart-icon']} />
                  <span className={styles.count}>
                    <span className={styles.num}>99</span>
                  </span>
                  <span className="hide">장바구니</span>
                </Link>
              </li>
              <li className="visible-mob">
                <button
                  type="button"
                  onClick={() => {
                    setIsNavOpen(prevIsNavOpen => !prevIsNavOpen);
                  }}
                >
                  {isNavOpen ? (
                    <CloseIcon className={styles['close-icon']} />
                  ) : (
                    <MenuIcon className={styles['menu-icon']} />
                  )}
                  <span className="hide">
                    메뉴 ${isNavOpen ? '닫기' : '열기'}
                  </span>
                </button>
              </li>
            </ul>
          )}
        </div>
      </header>
    </>
  );
};
