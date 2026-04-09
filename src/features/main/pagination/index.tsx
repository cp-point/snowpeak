import styles from './Pagination.module.scss';

export const renderCustomBullet = (
  index: number,
  className: string,
): string => {
  const number = (num: number) => num.toString().padStart(2, '0');
  return `<span class="${className} ${styles.bullet}">${number(index + 1)}</span>`;
};
