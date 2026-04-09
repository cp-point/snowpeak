import { useSyncExternalStore } from 'react';

interface UseMediaQueryProps {
  query: string;
  initialValue?: boolean;
}

export const useMediaQuery = ({
  query,
  initialValue = false,
}: UseMediaQueryProps) => {
  const subscribeChangeMedia = (callback: () => void) => {
    const media = window.matchMedia(query);

    media.addEventListener('change', callback);
    return () => {
      media.removeEventListener('change', callback);
    };
  };

  const getMediaMatches = () => {
    const media = window.matchMedia(query);

    return media.matches;
  };

  const isMatch = useSyncExternalStore(
    subscribeChangeMedia,
    getMediaMatches,
    () => initialValue,
  );

  return isMatch;
};
