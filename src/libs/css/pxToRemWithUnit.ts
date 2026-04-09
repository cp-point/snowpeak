import { toString } from '@/libs/compat';

import { pxToRem } from './pxToRem';

/**
 * px단위로 포함된 문자열을 받아 현재 루트 폰트 크기를 기준으로 rem단위로 포함된 문자열을 반환.
 *
 * @param px - px단위로 포함된 문자열.
 * @returns rem단위로 포함된 문자열.
 */
export const pxToRemWithUnit = (px: string) => {
  const match = px.match(/(\d+(?:\.\d+)?)(\w+)/g)?.at(0);

  if (!match) throw new Error('Invalid px value');

  const [, value] = match;

  return `${toString(pxToRem(Number(value)))}rem`;
};
