'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Image from 'next/image';

import { MinusIcon, PlusIcon } from '@/components/icons';
import { useBreakpoint } from '@/libs/mediaQuery';

import styles from './ImageViewer.module.scss';

interface ImageViewerProps {
  src: string;
  alt?: string;
}

export const ImageViewer = ({
  src,
  alt = '이미지',
  ...rest
}: ImageViewerProps) => {
  const isPC = useBreakpoint('pc');

  // 줌/스크롤 상태
  const [scale, setScale] = useState(1);
  const [baseScale, setBaseScale] = useState(1); // 100% 가로에 해당하는 기본 스케일
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scrollStart, setScrollStart] = useState({ left: 0, top: 0 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });

  const containerRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const maxScaleMultiplier = 3; // 기본 크기의 3배까지
  const scaleStep = 0.2;

  // 이미지 로드 시 100% 가로에 맞는 기본 스케일 계산
  const handleImageLoad = useCallback(() => {
    if (imageRef.current && containerRef.current) {
      const naturalWidth = imageRef.current.naturalWidth;
      const naturalHeight = imageRef.current.naturalHeight;

      setImageSize({
        width: naturalWidth,
        height: naturalHeight,
      });

      // 컨테이너 가로에 맞는 스케일 계산 (100% 가로)
      const containerWidth = containerRef.current.clientWidth;
      const widthScale = containerWidth / naturalWidth;

      setBaseScale(widthScale);
      setScale(widthScale); // 초기 스케일을 100% 가로로 설정
    }
  }, []);

  // 이미지 크기 업데이트
  const updateImageSize = useCallback(() => {
    if (!imageRef.current || !containerRef.current || !imageSize.width) return;

    const newWidth = imageSize.width * scale;
    const newHeight = imageSize.height * scale;

    // 이미지 크기를 스케일에 따라 직접 설정
    imageRef.current.style.width = `${newWidth.toString()}px`;
    imageRef.current.style.height = `${newHeight.toString()}px`;

    // 중앙 배치
    setTimeout(() => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;

        const scrollLeft = Math.max(0, (newWidth - containerWidth) / 2);
        const scrollTop = Math.max(0, (newHeight - containerHeight) / 2);

        containerRef.current.scrollLeft = scrollLeft;
        containerRef.current.scrollTop = scrollTop;
      }
    }, 10);
  }, [scale, imageSize]);

  // 스케일 변경시 이미지 크기 업데이트
  useEffect(() => {
    updateImageSize();
  }, [updateImageSize]);

  // 줌 인
  const handleZoomIn = useCallback(() => {
    setScale(prev => {
      const maxScale = baseScale * maxScaleMultiplier;
      const newScale = Math.min(prev + scaleStep, maxScale);
      return newScale;
    });
  }, [baseScale]);

  // 줌 아웃
  const handleZoomOut = useCallback(() => {
    setScale(prev => {
      const newScale = Math.max(prev - scaleStep, baseScale);
      return newScale;
    });
  }, [baseScale]);

  // 드래그 시작
  const handleDragStart = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;

    setIsDragging(true);
    setDragStart({ x: clientX, y: clientY });
    setScrollStart({
      left: containerRef.current.scrollLeft,
      top: containerRef.current.scrollTop,
    });
  }, []);

  // 드래그 중
  const handleDrag = useCallback(
    (clientX: number, clientY: number) => {
      if (!isDragging || !containerRef.current) return;

      const deltaX = dragStart.x - clientX;
      const deltaY = dragStart.y - clientY;

      containerRef.current.scrollLeft = scrollStart.left + deltaX;
      containerRef.current.scrollTop = scrollStart.top + deltaY;
    },
    [isDragging, dragStart, scrollStart],
  );

  // 드래그 종료
  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // 마우스 이벤트
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      handleDragStart(e.clientX, e.clientY);
    },
    [handleDragStart],
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      handleDrag(e.clientX, e.clientY);
    },
    [handleDrag],
  );

  // 터치 이벤트
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      handleDragStart(touch.clientX, touch.clientY);
    },
    [handleDragStart],
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (isDragging) {
        e.preventDefault();
        const touch = e.touches[0];
        handleDrag(touch.clientX, touch.clientY);
      }
    },
    [isDragging, handleDrag],
  );

  // 전역 이벤트 리스너
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      handleMouseMove(e);
    };
    const handleGlobalMouseUp = () => {
      handleDragEnd();
    };
    const handleGlobalTouchMove = (e: TouchEvent) => {
      handleTouchMove(e);
    };
    const handleGlobalTouchEnd = () => {
      handleDragEnd();
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      document.addEventListener('touchmove', handleGlobalTouchMove);
      document.addEventListener('touchend', handleGlobalTouchEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('touchmove', handleGlobalTouchMove);
      document.removeEventListener('touchend', handleGlobalTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleDragEnd, handleTouchMove]);

  return (
    <div className={styles['location-info']} {...rest}>
      {isPC && (
        <div className={styles.control}>
          <button
            className={clsx(styles['btn-control'], styles['zoom-in'])}
            onClick={handleZoomIn}
            disabled={scale >= baseScale * maxScaleMultiplier}
            type="button"
            aria-label="확대"
          >
            <PlusIcon size="2rem" />
          </button>
          <button
            className={clsx(styles['btn-control'], styles['zoom-out'])}
            onClick={handleZoomOut}
            disabled={scale <= baseScale}
            type="button"
            aria-label="축소"
          >
            <MinusIcon size="2rem" />
          </button>
        </div>
      )}

      {/* PC에서는 줌/스크롤 기능이 있는 이미지 뷰어 */}
      {isPC ? (
        <button
          ref={containerRef}
          className={styles['image-container']}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          type="button"
          aria-label={`${alt} - 드래그하여 이동, 줌 버튼으로 확대/축소 가능`}
          style={{
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
        >
          <Image
            ref={imageRef}
            src={src}
            alt={alt}
            width={4200}
            height={280}
            className={styles['zoomable-image']}
            onLoad={handleImageLoad}
            draggable={false}
          />
        </button>
      ) : (
        // 모바일에서는 기존 방식 유지
        <Image
          src={src}
          alt="이미지"
          width={4200}
          height={280}
          sizes="(max-width: 1200px) 100vw"
          className={styles.img}
        />
      )}
    </div>
  );
};
