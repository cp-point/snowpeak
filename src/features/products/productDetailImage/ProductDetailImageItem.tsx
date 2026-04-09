import Image from 'next/image';

interface ProductDetailImageItemProps {
  className?: string;
  src: string;
  alt: string;
}

export const ProductDetailImageItem = ({
  alt,
  src,
  className,
}: ProductDetailImageItemProps) => {
  return (
    <div className={className}>
      <Image
        priority
        src={src}
        alt={alt}
        width={800}
        height={800}
        sizes="(max-width: 1200px) 100vw, 800px"
      />
    </div>
  );
};
