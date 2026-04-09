'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/**
 * Next.js App Router에서 라우트 변경을 감지하는 커스텀 훅
 *
 * @param onStart - 라우트 변경이 시작될 때 실행되는 콜백 함수
 * @param onEnd - 라우트 변경이 완료될 때 실행되는 콜백 함수
 */
export const useRouteChange = ({
  onStart,
  onEnd,
}: {
  onStart?: () => void;
  onEnd?: () => void;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const prevRoute = useRef('');

  useEffect(() => {
    const cloneRouterPush = router.push.bind(router);

    router.push = (href, options) => {
      const currentPath = window.location.pathname;
      const nextPath = href.split('?').at(0);
      const isDifferentPath = currentPath !== nextPath;
      prevRoute.current = currentPath;

      if (isDifferentPath) {
        onStart?.();
      }
      cloneRouterPush(href, options);
    };

    const handlePopState = () => {
      onStart?.();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [onStart, router]);

  useEffect(() => {
    onEnd?.();
  }, [onEnd, pathname, searchParams]);
};
