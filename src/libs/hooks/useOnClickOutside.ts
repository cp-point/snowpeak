'use client';

import { useEventListener } from './useEventListener';

import type { RefObject } from 'react';

type Refs = RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[];

const hasRefCurrent = (refs: Refs) => {
  const isArray = Array.isArray(refs);

  return (isArray ? refs.every(ref => ref.current) : refs.current) as boolean;
};

const isClickedTarget = (refs: Refs, event: Event) => {
  const isArray = Array.isArray(refs);
  const target = event.target as HTMLElement | null;

  return isArray
    ? refs.some(ref => ref.current?.contains(target))
    : refs.current?.contains(target);
};

export const useOnClickOutside = ({
  refs,
  callback,
}: {
  refs: Refs;
  callback: (event: Event) => void;
}) => {
  const handler: typeof callback = event => {
    const isOutside = hasRefCurrent(refs) && !isClickedTarget(refs, event);

    if (isOutside) {
      callback(event);
    }
  };

  useEventListener('mousedown', handler);
  useEventListener('touchstart', handler);
};
