import { create } from 'zustand';

export interface QuickMenuLinkData {
  buttonText: string;
  href: string;
  isExternal: boolean;
  isOpen: boolean;
}

export interface QuickMenuLinkStore {
  quickMenuLinkData: QuickMenuLinkData;
  setQuickMenuLinkData: (data: QuickMenuLinkData) => void;
  resetQuickMenuLinkData: () => void;
  showQuickMenuLink: (
    href: string,
    isExternal?: boolean,
    buttonText?: string,
  ) => void;
  hideQuickMenuLink: () => void;
}

const initialState: QuickMenuLinkData = {
  buttonText: '',
  href: '',
  isExternal: false,
  isOpen: false,
};

export const useQuickMenuLinkStore = create<QuickMenuLinkStore>(set => ({
  quickMenuLinkData: initialState,

  setQuickMenuLinkData: data => {
    set({ quickMenuLinkData: data });
  },

  resetQuickMenuLinkData: () => {
    set({ quickMenuLinkData: initialState });
  },

  showQuickMenuLink: (href, isExternal = false, buttonText = '') => {
    set({
      quickMenuLinkData: {
        buttonText,
        href,
        isExternal,
        isOpen: true,
      },
    });
  },

  hideQuickMenuLink: () => {
    set({
      quickMenuLinkData: initialState,
    });
  },
}));
