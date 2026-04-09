import Image from 'next/image';

import styles from './GearSlider.module.scss';

interface GearSliderItemProps {
  src: string;
  alt: string;
}

export const GearSliderItem = ({ src, alt }: GearSliderItemProps) => {
  return (
    <div className={styles.slide}>
      <Image
        src={src}
        alt={alt}
        width={800}
        height={466}
        sizes="(max-width: 1200px) 100vw, 800px"
        className={styles.img}
      />
    </div>
  );
};
