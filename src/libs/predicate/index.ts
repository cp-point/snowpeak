export const isBoolean = (value: unknown) => {
  return typeof value === 'boolean';
};

export const isNumber = (value: unknown) => {
  return typeof value === 'number';
};

export const isString = (value: unknown) => {
  return typeof value === 'string';
};

export const isArray = (value: unknown): value is unknown[] => {
  return Array.isArray(value);
};

export const isNull = (value: unknown) => {
  return value === null;
};

export const isUndefined = (value: unknown) => {
  return value === undefined;
};

export const isLength = (value: unknown) => {
  return Number.isSafeInteger(value) && (value as number) >= 0;
};
