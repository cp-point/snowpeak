'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface UseSyncTabWithUrlProps {
  urlParamKey?: string;
  defaultTab: string;
  validTabsValues: string[];
}

/**
 * URL 파라미터와 탭 상태를 동기화하는 커스텀 훅
 *
 * @param {string} urlParamKey - URL 파라미터 키 이름
 * @param {string} defaultTab - 기본 탭 값
 * @param {string[]} validTabsValues - 유효한 탭 값 목록
 *
 * @returns {string} activeTab - 현재 활성화된 탭 값
 * @returns {Function} setActiveTab - 탭 값을 변경하는 함수
 *
 * @example
 * const { activeTab, setActiveTab } = useSyncTabWithUrl({
 *   defaultTab: 'profile',
 *   validTabsValues: ['profile', 'settings', 'notifications'],
 * });
 */
export const useSyncTabWithUrl = ({
  urlParamKey = 'tab',
  defaultTab,
  validTabsValues,
}: UseSyncTabWithUrlProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>(defaultTab);

  const changeTab = useCallback(
    (tabValue: string) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      const hasParams = newSearchParams.toString();

      if (hasParams) {
        newSearchParams.set(urlParamKey, tabValue);
        router.push(`${pathname}?${newSearchParams.toString()}`, {
          scroll: false,
        });
        setActiveTab(tabValue);
      } else {
        setActiveTab(defaultTab || validTabsValues[0]);
      }
    },
    [router, pathname, searchParams, urlParamKey, defaultTab, validTabsValues],
  );

  useEffect(() => {
    const tabFromUrl = searchParams.get(urlParamKey);

    if (tabFromUrl && validTabsValues.some(value => value === tabFromUrl)) {
      setActiveTab(tabFromUrl);
    } else if (!tabFromUrl && defaultTab) {
      changeTab(defaultTab);
    }
  }, [searchParams, urlParamKey, defaultTab, validTabsValues, changeTab]);

  return {
    activeTab,
    setActiveTab: changeTab,
  };
};
