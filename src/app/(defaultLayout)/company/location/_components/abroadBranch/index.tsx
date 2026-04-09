'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { FaxIcon, LocationIcon, MapIcon, PhoneIcon } from '@/components/icons';

import { InfoList } from '../companyInfoList';
import styles from './AbroadBranch.module.scss';

import type { Route } from 'next';
import type { ReactNode } from 'react';

type Category = 'japan' | 'taiwan' | 'usa' | 'others';

interface BranchData {
  imgPC: string;
  category: Category;
  title?: ReactNode;
  sub?: string;
  text?: string;
  location?: string;
  phone?: string;
  fax?: string;
  InfoList?: boolean;
  website?: Route;
  map?: Route;
}

export const AbroadBranch = () => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const japanRef = useRef<HTMLLIElement | null>(null);
  const taiwanRef = useRef<HTMLLIElement | null>(null);
  const usaRef = useRef<HTMLLIElement | null>(null);
  const othersRef = useRef<HTMLLIElement | null>(null);

  const refs = useMemo(
    () => ({
      japan: japanRef,
      taiwan: taiwanRef,
      usa: usaRef,
      others: othersRef,
    }),
    [japanRef, taiwanRef, usaRef, othersRef],
  );

  const handleScroll = (
    ref: React.RefObject<HTMLLIElement | null>,
    offset = 80,
  ) => {
    if (ref.current) {
      const elementTop =
        ref.current.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: elementTop - offset,
        behavior: 'smooth',
      });
    }
  };

  const navItems = [
    { label: '일본', category: 'japan' as Category },
    { label: '대만', category: 'taiwan' as Category },
    { label: '미국', category: 'usa' as Category },
    { label: '그 외', category: 'others' as Category },
  ];

  const data: BranchData[] = [
    {
      imgPC: '/img/company/company-head-pc.webp',
      category: 'japan',
      title: (
        <>
          Snow Peak
          <br /> HEADQUARTERS
        </>
      ),
      text: '약 50,000평의 광활한 자연 속에 자리하고 있는 스노우피크 본사는 오피스와 직영 매장, 애프터 서비스 센터, 박물관과 캠프필드를 갖추고 있습니다. 오피스 창문 너머에서 캠핑을 즐기는 유저들과 매일 마주하며, 스노우피크만의 독창적인 제품을 만들어내고 있습니다.',
      location: '56, Nakanohara, Sanjo-Shi, Niigata 955-0147 Japan',
      phone: '0256-46-5858',
      fax: '0256-46-5860',
      website: 'https://www.snowpeak.co.jp/locations/hq/',
      InfoList: false,
      map: 'https://maps.app.goo.gl/519Eq7usqSRNhjD67',
    },
    {
      imgPC: '/img/company/company-hq2-pc.webp',
      category: 'japan',
      title: (
        <>
          Snow Peak
          <br /> Operation Core HQ2
        </>
      ),
      text: '2017년 3월부터 운영 중인 HQ2는 스노우피크 제품의 제조부터 주문 처리, 고객 배송, 애프터 서비스에 이르기까지 모든 과정을 한데 모아 운영 효율을 높이고 유기적인 운영 시스템을 구축하였습니다. 검품과 제조 지원을 담당하는 자회사 스노우피크웰도 같은 공간에서 일하며 스노우피크의 제품 철학을 단단하게 만들어가고 있습니다.',
      location: '5-8, Shinkocho, Mitsuke-Shi, Niigata 954-8658 Japan',
      phone: '0258-66-1958',
      fax: '0258-66-1211',
      InfoList: false,
      map: 'https://maps.app.goo.gl/bKvHFd43UUKb8L9E9',
    },
    {
      imgPC: '/img/company/company-hq3-pc.webp',
      category: 'japan',
      title: (
        <>
          Snow Peak
          <br /> Tokyo HQ3
        </>
      ),
      text: '가장 빠르게 변화하는 도쿄 한복판에서 어패럴 사업부와 영업 부분, 관계사들을 한데 모은 통합 오피스입니다. 사람과 사람, 회사와 회사, 도시와 자연을 연결하는 커뮤니케이션 허브를 맡아 스노우피크가 제안하는 ‘NOASOBI(들놀이)’ 정신을 전 세계로 발신하고 있습니다.',
      location: '23F 1-5-8 Jingumae, Shibuya-ku, Tokyo 150-0001 Japan',
      phone: '03-6805-7738',
      fax: '03-6805-7759',
      InfoList: true,
      map: 'https://maps.app.goo.gl/A2ExM7abzQWmxvdb7',
    },
    {
      imgPC: '/img/company/company-taiwan-pc.webp',
      category: 'taiwan',
      title: (
        <>
          Snow Peak
          <br /> Taiwan, Inc.
        </>
      ),
      text: '2013년 본사 지점 설치로 전개를 시작한 대만 사업은 2023년 법인 설립 및 새로운 HQ Lounge로 이전하여 더 큰 걸음을 내디뎠습니다. 2025년 봄에는 카페 앤 레스토랑의 문을 열었으며, 가을에는 랜드스테이션 타이난 오픈을 앞두고 있습니다. 대만 고유의 문화와 동아시아의 여러 분위기가 조화롭게 섞인 나라에서 스노우피크만의 방식으로 브랜드를 알리고 있습니다.',
      location:
        '1F., No.500, Sec.5, Zhongshan N. Rd., Shilin Dist., Taipei City 111005, Taiwan',
      InfoList: false,
      map: 'https://maps.app.goo.gl/7ZjVJzGDhievd3wZ9',
    },
    {
      imgPC: '/img/company/company-hq4-pc.webp',
      category: 'usa',
      title: (
        <>
          Snow Peak
          <br /> HQ4
        </>
      ),
      sub: '(Snow Peak USA HEADQUARTERS)',
      text: '지구 반대편에서 스노우피크의 정신을 실현하기 위해 2019년 자회사 Snow Peak USA, Inc.를 설립, 오리건주 포틀랜드의 노브 힐(Nob Hill) 지역에 문을 열었습니다. 스노우피크의 전 제품을 갖춘 직영 매장과 애프터서비스, 모닥불 앞에 모여 만들었던 요리에서 영감을 받은 음식을 제공하는 레스토랑 타키비(TAKIBI)를 운영하며 스노우피크의 정신을 다채롭게 알리고 있습니다.',
      location: '404 NW 23rd Avenue, Portland, Oregon 97210, USA',
      website: 'https://www.snowpeak.com/',
      InfoList: false,
      map: 'https://maps.app.goo.gl/aL24CiQtRaiLnSoA8',
    },
    {
      imgPC: '/img/company/company-usa-pc.webp',
      category: 'usa',
      title: (
        <>
          Snow Peak
          <br /> Operations Core
        </>
      ),
      sub: '(Snow Peak USA)',
      text: '포틀랜드 북부에 위치한 1,124평 규모의 복합 공간입니다. Snow Peak USA의 핵심이 되는 창고와 배송 센터, 고객 서비스 부분, 북미 쇼룸을 운영하고 있습니다.',
      location: '6801 NE Columbia Blvd, Portland, Oregon 97218, USA',
      InfoList: false,
      map: 'https://maps.app.goo.gl/MZ29dTAyApVE5vLK6',
    },
    {
      imgPC: '/img/company/company-hq5-pc.webp',
      category: 'others',
      title: (
        <>
          Snow Peak
          <br /> HQ5
        </>
      ),
      sub: '(Snow Peak China HEADQUARTERS)',
      text: '',
      location:
        '5-1-81, 5F, Vanke Times Center, No.3 ShiliPu, Chaoyang District, Beijing, 100020, China',
      website: 'https://www.snowpeak.cn/',
      InfoList: false,
      map: '#',
    },
    {
      imgPC: '/img/company/company-london-pc.webp',
      category: 'others',
      title: (
        <>
          Snow Peak
          <br /> London, Limited.
        </>
      ),
      text: '',
      location: '16A Regent Street, St James’s, London, SW1Y 4PH, UK',
      website: 'https://uk.snowpeak.com/',
      InfoList: false,
      map: '#',
    },
  ];

  const connectedRefs: Record<Category, boolean> = {
    japan: false,
    taiwan: false,
    usa: false,
    others: false,
  };

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px 0px 0px',
      threshold: 0.5,
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const category = (entry.target as HTMLElement).dataset
            .category as Category;
          setActiveCategory(category);
        }
      });
    }, observerOptions);

    Object.entries(refs).forEach(([category, ref]) => {
      if (ref.current) {
        ref.current.dataset.category = category;
        observer.observe(ref.current);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [refs]);

  return (
    <div className={styles['sidebar-layout']}>
      <div className={styles['nav-wrap']}>
        {navItems.map(({ label, category }) => (
          <button
            key={category}
            className={activeCategory === category ? styles.active : ''}
            onClick={() => {
              handleScroll(refs[category]);
              setActiveCategory(category);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className={styles.content}>
        {data.map((item, index) => {
          let itemRef: React.RefObject<HTMLLIElement | null> | undefined;

          if (!connectedRefs[item.category]) {
            itemRef = refs[item.category];
            connectedRefs[item.category] = true;
          }

          return (
            <li key={index} className={styles.row} ref={itemRef}>
              <Image
                src={item.imgPC}
                width={1407}
                height={620}
                alt="branch image"
                className={styles.img}
              />
              <div className={styles.inner}>
                <div className={styles['title-wrap']}>
                  <h2 className={styles.title}>
                    {item.title}
                    <p className={styles.sub}>{item.sub}</p>
                  </h2>
                  {item.map && (
                    <Link
                      href={item.map}
                      target="_blank"
                      className={styles.icon}
                    >
                      <MapIcon size="3.2rem" />
                    </Link>
                  )}
                </div>
                <div className={styles['desc-wrap']}>
                  {item.text && <div className={styles.text}>{item.text}</div>}
                  <div className={styles.info}>
                    {item.location && (
                      <div className={styles['info-item']}>
                        <LocationIcon size="2.4rem" />
                        <span>{item.location}</span>
                      </div>
                    )}
                    {item.phone && (
                      <div className={styles['info-item']}>
                        <PhoneIcon size="2.4rem" />
                        <span>{item.phone}</span>
                      </div>
                    )}
                    {item.fax && (
                      <div className={styles['info-item']}>
                        <FaxIcon size="2.4rem" />
                        <span>{item.fax}</span>
                      </div>
                    )}
                  </div>
                  {item.website && (
                    <Link
                      href={item.website}
                      className={styles.link}
                      target="_blank"
                    >
                      웹사이트
                    </Link>
                  )}
                </div>
              </div>
              {item.InfoList && (
                <div className={styles['info-list']}>
                  <h3 className={styles['info-head']}>일본 내 영업소</h3>
                  <InfoList
                    columns={1}
                    items={[
                      {
                        label: '오사카 영업소',
                        value:
                          '大阪府大阪市淀川区西中島7丁目1-26 オリエンタル新大阪ビル803 Oriental Shin-Osaka Building 803 7-1-26 Nishinakajima, Yodogawa-ku, Osaka-Shi, Osaka 532-0011 Japan',
                      },
                      {
                        label: '직영점',
                        value: '34점포(2023년 12월말 기준)',
                      },
                      {
                        label: '캠프필드',
                        value: '9개소(2023년 12월말 기준)',
                      },
                    ]}
                    labelWidth="150px"
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
