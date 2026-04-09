import { useMediaQueryStore } from './useMediaQueryStore';

export type Orientation = 'landscape' | 'portrait';

export const useOrientation = (orientation: Orientation): boolean | null => {
  const isPortrait = useMediaQueryStore(state => state.isPortrait);
  const isPortraitOrientation = orientation === 'portrait';

  if (isPortrait === null) {
    return null;
  }

  return isPortraitOrientation ? isPortrait : !isPortrait;
};
