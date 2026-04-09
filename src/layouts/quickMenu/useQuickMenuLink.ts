import { useCallback } from 'react';

import { useQuickMenuLinkStore } from './useQuickMenuLinkStore';

export interface UseQuickMenuLinkOptions {
  /** 버튼 텍스트 */
  buttonText?: string;
  /** 외부 링크 여부 */
  isExternal?: boolean;
}

export const useQuickMenuLink = ({
  buttonText,
  isExternal = false,
}: UseQuickMenuLinkOptions = {}) => {
  const { quickMenuLinkData, showQuickMenuLink, hideQuickMenuLink } =
    useQuickMenuLinkStore();

  const show = useCallback(
    (href: string) => {
      showQuickMenuLink(href, isExternal, buttonText);
    },
    [buttonText, isExternal, showQuickMenuLink],
  );

  const hide = useCallback(() => {
    hideQuickMenuLink();
  }, [hideQuickMenuLink]);

  return {
    isOpen: quickMenuLinkData.isOpen,
    show,
    hide,
  };
};
