'use client';

import { useEffect } from 'react';

import { useQuickMenuLink } from '@/layouts/quickMenu/useQuickMenuLink';

export const FieldEventsAttendance = () => {
  const { show, hide } = useQuickMenuLink({
    buttonText: '참여하기',
  });

  useEffect(() => {
    show('#');

    return () => {
      hide();
    };
  }, [show, hide]);

  return <></>;
};
