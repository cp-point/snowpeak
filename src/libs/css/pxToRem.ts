import { ROOT_FONT_SIZE } from './consts';

/**
 * px 숫자값을 받아 현재 루트 폰트 크기를 기준으로 rem 숫자값 반환.
 *
 * @param px - px 숫자값.
 * @returns rem 숫자값.
 */
export const pxToRem = (px: number) => {
  return px / ROOT_FONT_SIZE;
};
