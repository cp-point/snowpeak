import styles from './map.module.scss';

export const Map = () => {
  return (
    <div className={styles['map-area']}>
      <div className={styles.inner}>지도영역</div>
    </div>
  );
};
