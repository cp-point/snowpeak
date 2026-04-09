import Image from 'next/image';

import styles from './ProductInfoDialog.module.scss';

export const ProductInfoDialog = () => {
  return (
    <>
      <div className={styles.item}>
        <div className={styles.header}>
          <span>수선 예시 건</span>
        </div>
        <div className={styles['figure-wrap']}>
          <figure className={styles.figure}>
            <figcaption className={styles.caption}>전체컷</figcaption>
            <Image
              priority
              src="/img/customerService/repair-example1.webp"
              width={355}
              height={240}
              alt="전체컷 이미지"
              className={styles.image}
            />
          </figure>
          <figure className={styles.figure}>
            <figcaption className={styles.caption}>확대컷</figcaption>
            <Image
              priority
              src="/img/customerService/repair-example2.webp"
              width={355}
              height={240}
              alt="확대컷 이미지"
              className={styles.image}
            />
          </figure>
        </div>
      </div>
      <div className={styles.item}>
        <div className={styles.header}>
          <span>수리 예시 건</span>
        </div>
        <div className={styles['figure-wrap']}>
          <figure className={styles.figure}>
            <figcaption className={styles.caption}>
              몇 번째 마디인지 확인할 수 있는 전체 컷
            </figcaption>
            <Image
              priority
              src="/img/customerService/repair-example3.webp"
              alt="몇 번째 마디인지 확인할 수 있는 전체 컷 이미지"
              width={355}
              height={240}
              className={styles.image}
            />
          </figure>
          <figure className={styles.figure}>
            <figcaption className={styles.caption}>
              손상부위를 확인할 수 있는 확대 컷
            </figcaption>
            <Image
              priority
              src="/img/customerService/repair-example4.webp"
              width={355}
              height={240}
              alt="손상부위를 확인할 수 있는 확대 컷 이미지"
              className={styles.image}
            />
          </figure>
        </div>
      </div>
    </>
  );
};
