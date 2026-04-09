import Image from 'next/image';

import styles from './ApparelSlider.module.scss';

interface ApparelSliderItemProps {
  src: string;
  alt: string;
  className?: string;
}

export const ApparelSliderItem = ({ src, alt }: ApparelSliderItemProps) => {
  return (
    <div className={styles.slide}>
      <Image
        src={src}
        alt={alt}
        width={330}
        height={559}
        sizes="(max-width: 1200px) 100vw, 330px"
        className={styles.img}
      />
    </div>
  );
};
