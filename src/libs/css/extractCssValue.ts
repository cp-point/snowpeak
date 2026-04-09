/**
 * 문자열에서 숫자+단위로 구성된 값을 추출하여 반환.
 *
 * @param string - CSS값이 포함된 문자열.
 * @returns CSS값 반환.
 */
export const extractCssValue = (string: string) => {
  const match = string.match(/(\d+(?:\.\d+)?)(\w+)/g)?.at(0);

  if (!match) throw new Error('Empty CSS value');

  const [value] = match;

  return value;
};
