import { toString } from '@/libs/compat';

import { remToPx } from './remToPx';

/**
 * rem단위로 포함된 문자열을 받아 현재 루트 폰트 크기를 기준으로 px단위로 포함된 문자열을 반환.
 *
 * @param rem - rem단위로 포함된 문자열.
 * @returns px단위로 포함된 문자열.
 */
export const remToPxWithUnit = (rem: string) => {
  const match = rem.match(/(\d+(?:\.\d+)?)(\w+)/g)?.at(0);

  if (!match) throw new Error('Invalid rem value');

  const [, value] = match;

  return `${toString(remToPx(Number(value)))}px`;
};
