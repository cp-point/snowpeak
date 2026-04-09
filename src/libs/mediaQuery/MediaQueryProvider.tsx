'use client';

import { useEffect } from 'react';

import { toString } from '@/libs/compat';
import { pxToRem } from '@/libs/css';

import { BREAKPOINTS } from './consts';
import { useMediaQuery } from './useMediaQuery';
import { useMediaQueryStore } from './useMediaQueryStore';

import type { ReactNode } from 'react';

const MEDIA_QUERY = {
  sm: `(width >= ${toString(pxToRem(BREAKPOINTS.sm) * (10 / 16))}rem)`,
  md: `(width >= ${toString(pxToRem(BREAKPOINTS.md) * (10 / 16))}rem)`,
  pc: `(width >= ${toString(pxToRem(BREAKPOINTS.pc) * (10 / 16))}rem)`,
  lg: `(width >= ${toString(pxToRem(BREAKPOINTS.lg) * (10 / 16))}rem)`,
  xl: `(width >= ${toString(pxToRem(BREAKPOINTS.xl) * (10 / 16))}rem)`,
  '2xl': `(width >= ${toString(pxToRem(BREAKPOINTS['2xl']) * (10 / 16))}rem)`,
};

// const ORIENTATION_MEDIA_QUERY = {
//   portrait: '(orientation: portrait)',
//   landscape: '(orientation: landscape)',
// };

export const MediaQueryProvider = ({ children }: { children: ReactNode }) => {
  const { setBreakpoint, setOrientation } = useMediaQueryStore();

  const isSm = useMediaQuery({
    query: MEDIA_QUERY.sm,
    initialValue: true,
  });
  const isMd = useMediaQuery({
    query: MEDIA_QUERY.md,
    initialValue: true,
  });
  const isPc = useMediaQuery({
    query: MEDIA_QUERY.pc,
    initialValue: true,
  });
  const isLg = useMediaQuery({
    query: MEDIA_QUERY.lg,
    initialValue: true,
  });
  const isXl = useMediaQuery({
    query: MEDIA_QUERY.xl,
    initialValue: true,
  });
  const is2xl = useMediaQuery({
    query: MEDIA_QUERY['2xl'],
    initialValue: true,
  });
  const isPortrait = useMediaQuery({
    query: '(orientation: portrait)',
    initialValue: true,
  });

  useEffect(() => {
    setBreakpoint('isSm', true);
    setBreakpoint('isMd', true);
    setBreakpoint('isPc', true);
    setBreakpoint('isLg', true);
    setBreakpoint('isXl', true);
    setBreakpoint('is2xl', true);
    setOrientation(true);
  }, [setBreakpoint, setOrientation]);

  useEffect(() => {
    setBreakpoint('isSm', isSm);
  }, [isSm, setBreakpoint]);

  useEffect(() => {
    setBreakpoint('isMd', isMd);
  }, [isMd, setBreakpoint]);

  useEffect(() => {
    setBreakpoint('isPc', isPc);
  }, [isPc, setBreakpoint]);

  useEffect(() => {
    setBreakpoint('isLg', isLg);
  }, [isLg, setBreakpoint]);

  useEffect(() => {
    setBreakpoint('isXl', isXl);
  }, [isXl, setBreakpoint]);

  useEffect(() => {
    setBreakpoint('is2xl', is2xl);
  }, [is2xl, setBreakpoint]);

  useEffect(() => {
    setOrientation(isPortrait);
  }, [isPortrait, setOrientation]);

  return <>{children}</>;
};
