'use client';

import { useEffect } from 'react';

import { useQuickMenuLink } from '@/layouts/quickMenu/useQuickMenuLink';

export const CampfieldReserve = () => {
  const { show, hide } = useQuickMenuLink({
    buttonText: '예약하기',
  });

  useEffect(() => {
    show('/campfield/camps/checkout/info');

    return () => {
      hide();
    };
  }, [show, hide]);

  return <></>;
};
