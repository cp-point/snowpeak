import { BREAKPOINTS } from './consts';
import { useMediaQueryStore } from './useMediaQueryStore';

export type Breakpoint = keyof typeof BREAKPOINTS;

export const useBreakpoint = (breakpoint: Breakpoint): boolean | null => {
  return useMediaQueryStore(state => {
    switch (breakpoint) {
      case 'sm':
        return state.isSm;
      case 'md':
        return state.isMd;
      case 'pc':
        return state.isPc;
      case 'lg':
        return state.isLg;
      case 'xl':
        return state.isXl;
      case '2xl':
        return state.is2xl;
      default:
        throw new Error('Invalid Breakpoint');
    }
  });
};
