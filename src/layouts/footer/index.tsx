'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { AgreeNewsletterDialog } from '@/features/common/agreeNewsletterDialog';
import { AllCampfieldTermsDialog } from '@/features/common/allCampfieldTermsDialog';
import { AllPointTermsDialog } from '@/features/common/allPointTermsDialog';
import { AllPolicyDialog } from '@/features/common/allPolicyDialog';
import { AllTermsDialog } from '@/features/common/allTermsDialog';
import {
  CircleBlogIcon,
  CircleFacebookIcon,
  CircleInstagramIcon,
  CircleYoutubeIcon,
  LinkArrow,
  Logo,
  LongArrow,
} from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './Footer.module.scss';

export const Footer = () => {
  const isPc = useBreakpoint('pc');
  const [isAllPolicyDialogOpen, setIsAllPolicyDialogOpen] = useState(false);
  const [isAllTermsDialogOpen, setIsAllTermsDialogOpen] = useState(false);
  const [isAllPointTermsDialogOpen, setIsAllPointTermsDialogOpen] =
    useState(false);
  const [isAllCampfieldTermsDialogOpen, setIsAllCampfieldTermsDialogOpen] =
    useState(false);
  const [isAgreeNewsletterDialogOpen, setIsAgreeNewsletterDialogOpen] =
    useState(false);

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.info}>
            <Logo className={styles.logo} />
            <ul className={styles.links}>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setIsAllPolicyDialogOpen(true);
                  }}
                >
                  개인정보처리방침
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setIsAllTermsDialogOpen(true);
                  }}
                >
                  이용약관
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setIsAllPointTermsDialogOpen(true);
                  }}
                >
                  포인트 회원 약관
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setIsAllCampfieldTermsDialogOpen(true);
                  }}
                >
                  캠프필드 이용안내
                </button>
              </li>
            </ul>
            <p className={styles.license}>
              통신판매번호 : 2013-서울양천-0216{' '}
              <span className={styles.separator} />
              사업자 등록번호 : 141-81-13751{' '}
              <Link href="/">사업자 정보 확인</Link>
            </p>
            <address className={styles.address}>
              주식회사 스노우피크코리아 대표이사: 김남형
              <span className={styles.separator} />
              서울특별시 양천구 공항대로 602 (목동 507-17)
            </address>
            <p className={styles.tell}>
              FAX : <a href="tel:02-6203-1959">02-6203-1959</a> <span />
              E-mail :
              <a href="mailto:snowpeak@snowpeak.co.kr">
                snowpeak@snowpeak.co.kr
              </a>
            </p>
            <p className={styles.copyright}>
              Copyright© 2025 Snow Peak Inc. All Rights Reserved.
            </p>
            <ul className={styles['links-2']}>
              <li>
                <Link href="/company">회사소개</Link>
              </li>
              <li>
                <Link href="/store">매장안내</Link>
              </li>
              <li>
                <Link href="/user-service">유저서비스</Link>
              </li>
            </ul>
            <Link href="/location" className={styles.apparel}>
              Outdoor Life Active Apparel
              <LongArrow />
            </Link>
            <ul className={styles.sns}>
              <li>
                <Link href="#">
                  <CircleYoutubeIcon />
                  <span className="hide">Youtube</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <CircleFacebookIcon />
                  <span className="hide">Facebook</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <CircleInstagramIcon />
                  <span className="hide">Instagram</span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <CircleBlogIcon />
                  <span className="hide">Blog</span>
                </Link>
              </li>
            </ul>
          </div>
          <ul className={styles.menu}>
            <li>
              회사소개
              <ul>
                <li>
                  <Link href="/ceo">CEO 인사말</Link>
                </li>
                <li>
                  <Link href="/location">회사 위치</Link>
                </li>
                <li>
                  <Link href="/history">연혁</Link>
                </li>
                <li>
                  <Link href="/csv">CSV 공유가치창출</Link>
                </li>
                <li>
                  <Link href="/recruit">인재 채용</Link>
                </li>
              </ul>
            </li>
            <li>
              매장안내
              <ul>
                <li>
                  <Link href="/store">직영점</Link>
                </li>
                <li>
                  <Link href="/store">인스토어</Link>
                </li>
                <li>
                  <Link href="/store">샵인샵</Link>
                </li>
                <li>
                  <Link href="/store">엔트리샵</Link>
                </li>
                <li>
                  <Link href="/store">매장 개설 문의</Link>
                </li>
              </ul>
            </li>
            <li>
              유저서비스
              <ul>
                <li>
                  <Link href="/warranty">영구보증</Link>
                </li>
                <li>
                  <Link href="/user-service">유저 서비스 접수</Link>
                </li>
                <li>
                  <Link href="/product-usage">제품 사용법 안내</Link>
                </li>
                <li>
                  <Link href="/download">취급설명서 다운로드</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/contact">1:1 문의</Link>
                </li>
              </ul>
            </li>
          </ul>
          <div className={styles.other}>
            <form
              className={styles['news-letter']}
              onSubmit={e => {
                e.preventDefault();
              }}
            >
              <label htmlFor="newsLetter">뉴스레터 신청</label>
              <input
                type="email"
                id="newsLetter"
                placeholder="이메일을 입력해 주세요."
              />
              <button
                type="submit"
                onClick={() => {
                  setIsAgreeNewsletterDialogOpen(true);
                }}
              >
                <LinkArrow />
                <span className="hide">구독하기</span>
              </button>
            </form>
            <p className={styles.contact}>
              <Link href="/catalog">
                <Image
                  src={
                    isPc
                      ? '/img/common/catalog-pc.webp'
                      : '/img/common/catalog.webp'
                  }
                  width={isPc ? 686 : 343}
                  height={120}
                  alt="2025 Outdoor Lifestyle Catalog"
                />
              </Link>
              <Link href="/contact">
                <Image
                  src={
                    isPc
                      ? '/img/common/contact-pc.webp'
                      : '/img/common/contact.webp'
                  }
                  width={isPc ? 686 : 343}
                  height={120}
                  alt="제휴/견전 문의"
                />
              </Link>
            </p>
          </div>
        </div>
      </footer>

      <AllPolicyDialog
        open={isAllPolicyDialogOpen}
        onOpenChange={setIsAllPolicyDialogOpen}
      />
      <AllTermsDialog
        open={isAllTermsDialogOpen}
        onOpenChange={setIsAllTermsDialogOpen}
      />
      <AllPointTermsDialog
        open={isAllPointTermsDialogOpen}
        onOpenChange={setIsAllPointTermsDialogOpen}
      />
      <AllCampfieldTermsDialog
        open={isAllCampfieldTermsDialogOpen}
        onOpenChange={setIsAllCampfieldTermsDialogOpen}
      />
      <AgreeNewsletterDialog
        open={isAgreeNewsletterDialogOpen}
        onOpenChange={setIsAgreeNewsletterDialogOpen}
      />
    </>
  );
};
