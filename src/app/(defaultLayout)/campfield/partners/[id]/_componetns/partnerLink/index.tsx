'use client';

import { useEffect } from 'react';

import { useQuickMenuLink } from '@/layouts/quickMenu/useQuickMenuLink';

export const PartnerLink = () => {
  const { show, hide } = useQuickMenuLink({
    buttonText: '바로가기',
    isExternal: true,
  });

  useEffect(() => {
    show('#');

    return () => {
      hide();
    };
  }, [show, hide]);

  return <></>;
};
