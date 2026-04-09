import { ROOT_FONT_SIZE } from './consts';

/**
 * rem 숫자값을 받아 현재 루트 폰트 크기를 기준으로 px 숫자값 반환.
 *
 * @param rem - rem 숫자값.
 * @returns px 숫자값.
 */
export const remToPx = (rem: number) => {
  return rem * ROOT_FONT_SIZE;
};
