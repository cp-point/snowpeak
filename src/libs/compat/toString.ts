export const toString = (
  value: null | undefined | string | number | boolean,
) => {
  if (value === null || value === undefined || typeof value === 'boolean') {
    return '';
  }

  return String(value);
};
