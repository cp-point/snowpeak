import { create } from 'zustand';

interface MediaQueryState {
  isSm: boolean | null;
  isMd: boolean | null;
  isPc: boolean | null;
  isLg: boolean | null;
  isXl: boolean | null;
  is2xl: boolean | null;
  isPortrait: boolean | null;
  setBreakpoint: (breakpoint: string, value: boolean) => void;
  setOrientation: (isPortrait: boolean) => void;
}

export const useMediaQueryStore = create<MediaQueryState>(set => ({
  isSm: null,
  isMd: null,
  isPc: null,
  isLg: null,
  isXl: null,
  is2xl: null,
  isPortrait: null,
  setBreakpoint: (breakpoint: string, value: boolean) => {
    set(state => ({
      ...state,
      [breakpoint]: value,
    }));
  },
  setOrientation: (isPortrait: boolean) => {
    set(state => ({
      ...state,
      isPortrait,
    }));
  },
}));
