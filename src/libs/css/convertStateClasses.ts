export const convertStateClasses = (ua: string) => {
  return `is-${ua.toLowerCase().replace(/\s+/g, '-')}`;
};
