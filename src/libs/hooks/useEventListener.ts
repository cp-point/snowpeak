'use client';

import { useEffect } from 'react';

import type { RefObject } from 'react';

interface UseEventListener {
  <K extends keyof MediaQueryListEventMap>(
    type: K,
    callback: (event: MediaQueryListEventMap[K]) => void,
    targetRef: RefObject<MediaQueryList>,
    options?: boolean | AddEventListenerOptions,
  ): void;
  <K extends keyof WindowEventMap>(
    type: K,
    callback: (event: WindowEventMap[K]) => void,
    targetRef?: undefined,
    options?: boolean | AddEventListenerOptions,
  ): void;
  <
    K extends keyof HTMLElementEventMap & keyof SVGElementEventMap,
    T extends Element = K extends keyof HTMLElementEventMap
      ? HTMLDivElement
      : SVGElement,
  >(
    type: K,
    callback:
      | ((event: HTMLElementEventMap[K]) => void)
      | ((event: SVGElementEventMap[K]) => void),
    targetRef: RefObject<T>,
    options?: boolean | AddEventListenerOptions,
  ): void;
  <K extends keyof DocumentEventMap>(
    type: K,
    callback: (event: DocumentEventMap[K]) => void,
    targetRef: RefObject<Document>,
    options?: boolean | AddEventListenerOptions,
  ): void;
}

export const useEventListener: UseEventListener = <
  KW extends keyof WindowEventMap,
  KH extends keyof HTMLElementEventMap & keyof SVGElementEventMap,
  KM extends keyof MediaQueryListEventMap,
  T extends HTMLElement | SVGAElement | MediaQueryList = HTMLElement,
>(
  type: KW | KH | KM,
  callback: (
    event:
      | WindowEventMap[KW]
      | HTMLElementEventMap[KH]
      | SVGElementEventMap[KH]
      | MediaQueryListEventMap[KM]
      | Event,
  ) => void,
  targetRef?: RefObject<T>,
  options?: boolean | AddEventListenerOptions,
) => {
  useEffect(() => {
    const targetElement: T | Window = targetRef?.current ?? window;

    const listener: typeof callback = event => {
      callback(event);
    };

    targetElement.addEventListener(type, listener, options);
    return () => {
      targetElement.removeEventListener(type, listener, options);
    };
  }, [type, callback, options, targetRef]);
};
