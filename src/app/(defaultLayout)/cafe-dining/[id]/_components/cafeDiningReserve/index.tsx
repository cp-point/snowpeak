'use client';

import { useEffect } from 'react';

import { useQuickMenuLink } from '@/layouts/quickMenu/useQuickMenuLink';

export const CafeDiningReserve = () => {
  const { show, hide } = useQuickMenuLink({
    buttonText: '예약하기',
    isExternal: true,
  });

  useEffect(() => {
    show(
      'https://map.naver.com/p/entry/place/1451740778?c=15.00,0,0,0,dh&placePath=/booking',
    );

    return () => {
      hide();
    };
  }, [show, hide]);

  return <></>;
};
