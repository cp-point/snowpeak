'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PhilosophyCamp } from '@/app/(defaultLayout)/brand/philosophy/_components/philosophyCamp';
import { PhilosophyFood } from '@/app/(defaultLayout)/brand/philosophy/_components/philosophyFood';
import { PhilosophyLife } from '@/app/(defaultLayout)/brand/philosophy/_components/philosophyLife';
import { PhilosophyWear } from '@/app/(defaultLayout)/brand/philosophy/_components/philosophyWear';
import { PhilosophyWork } from '@/app/(defaultLayout)/brand/philosophy/_components/philosophyWork';
import { Main } from '@/layouts/main';
import { MainContainer } from '@/layouts/main/MainContainer.ui';
import { TopArea } from '@/layouts/topArea';
import { TopAreaBreadcrumb } from '@/layouts/topArea/TopAreaBreadcrumb.ui';
import ScrollIndicator from '@/components/scrollIndicator';

import styles from './page.module.scss';

gsap.registerPlugin(ScrollTrigger);

const PhilosophyPage = () => {
  const [activeTab, setActiveTab] = useState<
    'camp' | 'wear' | 'food' | 'life' | 'work'
  >('camp');
  const tabRefs = useRef<HTMLLIElement[]>([]);

  const handleTabChange = (
    newTab: 'camp' | 'wear' | 'food' | 'life' | 'work',
  ) => {
    if (newTab === activeTab) return;

    setActiveTab(newTab);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        tabRefs.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: {
            amount: 0.5,
          },
        },
        '<',
      );
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <Main className={styles.main}>
      <ScrollIndicator />
      <TopArea>
        <TopAreaBreadcrumb
          className={styles.breadcrumb}
          data={[
            {
              id: 'Home',
              label: 'Home',
              href: '/',
            },
            {
              id: 'Brand',
              label: 'Brand',
              href: '/brand',
            },
            {
              id: '유의식주동',
              label: '유의식주동',
              href: '/brand/philosophy',
            },
          ]}
        />
      </TopArea>
      <MainContainer maxWidth="100vw">
        <h2 className={`${styles.title} visible-pc`}>유의식주동</h2>

        <ul className={styles['tab-list']}>
          <li
            value="camp"
            className={`${styles['tab-trigger']} ${activeTab === 'camp' ? styles.active : ''}`}
            ref={el => {
              if (el) tabRefs.current[0] = el;
            }}
          >
            <button
              type="button"
              onClick={() => {
                handleTabChange('camp');
              }}
            >
              <div
                className={`${styles['tab-trigger-content']} ${styles['tab-trigger-content-camp']}`}
              >
                <div className={styles['tab-trigger-text-box']}>
                  <span className={styles['tab-trigger-text01']}>遊</span>
                  <span className={styles['tab-trigger-text02']}>CAMP</span>
                </div>
              </div>
            </button>
          </li>
          <li
            value="wear"
            className={`${styles['tab-trigger']} ${activeTab === 'wear' ? styles.active : ''}`}
            ref={el => {
              if (el) tabRefs.current[1] = el;
            }}
          >
            <button
              type="button"
              onClick={() => {
                handleTabChange('wear');
              }}
            >
              <div
                className={`${styles['tab-trigger-content']} ${styles['tab-trigger-content-wear']}`}
              >
                <div className={styles['tab-trigger-text-box']}>
                  <span className={styles['tab-trigger-text01']}>衣</span>
                  <span className={styles['tab-trigger-text02']}>WEAR</span>
                </div>
              </div>
            </button>
          </li>
          <li
            value="food"
            className={`${styles['tab-trigger']} ${activeTab === 'food' ? styles.active : ''}`}
            ref={el => {
              if (el) tabRefs.current[2] = el;
            }}
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('food');
              }}
            >
              <div
                className={`${styles['tab-trigger-content']} ${styles['tab-trigger-content-food']}`}
              >
                <div className={styles['tab-trigger-text-box']}>
                  <span className={styles['tab-trigger-text01']}>食</span>
                  <span className={styles['tab-trigger-text02']}>FOOD</span>
                </div>
              </div>
            </button>
          </li>
          <li
            value="life"
            className={`${styles['tab-trigger']} ${activeTab === 'life' ? styles.active : ''}`}
            ref={el => {
              if (el) tabRefs.current[3] = el;
            }}
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('life');
              }}
            >
              <div
                className={`${styles['tab-trigger-content']} ${styles['tab-trigger-content-life']}`}
              >
                <div className={styles['tab-trigger-text-box']}>
                  <span className={styles['tab-trigger-text01']}>住</span>
                  <span className={styles['tab-trigger-text02']}>LIFE</span>
                </div>
              </div>
            </button>
          </li>
          <li
            value="work"
            className={`${styles['tab-trigger']} ${activeTab === 'work' ? styles.active : ''}`}
            ref={el => {
              if (el) tabRefs.current[4] = el;
            }}
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('work');
              }}
            >
              <div
                className={`${styles['tab-trigger-content']} ${styles['tab-trigger-content-work']}`}
              >
                <div className={styles['tab-trigger-text-box']}>
                  <span className={styles['tab-trigger-text01']}>動</span>
                  <span className={styles['tab-trigger-text02']}>WORK</span>
                </div>
              </div>
            </button>
          </li>
        </ul>

        {activeTab === 'camp' && (
          <PhilosophyCamp onTabChange={handleTabChange} />
        )}
        {activeTab === 'wear' && (
          <PhilosophyWear onTabChange={handleTabChange} />
        )}
        {activeTab === 'food' && (
          <PhilosophyFood onTabChange={handleTabChange} />
        )}
        {activeTab === 'life' && (
          <PhilosophyLife onTabChange={handleTabChange} />
        )}
        {activeTab === 'work' && (
          <PhilosophyWork onTabChange={handleTabChange} />
        )}
      </MainContainer>
    </Main>
  );
};

export default PhilosophyPage;
