import Image from 'next/image';

interface OptionDetailItemProps {
  src: string;
  alt: string;
}

export const OptionDetailItem = ({ src, alt }: OptionDetailItemProps) => {
  return (
    <div>
      <Image
        src={src}
        alt={alt}
        width={440}
        height={440}
        sizes="(max-width: 1200px) 100vw, 440px"
      />
    </div>
  );
};
