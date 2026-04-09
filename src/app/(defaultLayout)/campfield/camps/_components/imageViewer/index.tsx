'use client';

import { useEffect, useRef, useState } from 'react';
import {
  TransformComponent,
  TransformWrapper,
  useControls,
} from 'react-zoom-pan-pinch';

import { MinusIcon, PlusIcon } from '@/components/icons';

import styles from './ImageViewer.module.scss';

import type { RefObject } from 'react';

const MIN_SCALE = 1;
const MAX_SCALE = 8;

const Controls = ({
  spotRef,
}: {
  spotRef: RefObject<HTMLDivElement | null>;
}) => {
  const [scale, setScale] = useState(1);
  const { zoomIn, zoomOut, instance, zoomToElement } = useControls();

  const onZoomIn = () => {
    zoomIn();
  };

  const onZoomOut = () => {
    zoomOut();
  };

  useEffect(() => {
    if (spotRef.current) {
      zoomToElement(spotRef.current, 1, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const unsubscribe = instance.onChange(ref => {
      if (scale === ref.state.scale) return;

      setScale(ref.state.scale);
    });

    return unsubscribe;
  }, [instance, scale]);

  return (
    <div className={styles.controls}>
      <button
        className={styles['zoom-in-button']}
        type="button"
        aria-label="확대"
        disabled={scale === MAX_SCALE}
        onClick={onZoomIn}
      >
        <PlusIcon size="2rem" />
      </button>
      <button
        className={styles['zoom-out-button']}
        type="button"
        aria-label="축소"
        disabled={scale === MIN_SCALE}
        onClick={onZoomOut}
      >
        <MinusIcon size="2rem" />
      </button>
    </div>
  );
};

interface ImageViewerProps {
  src: string;
  alt?: string;
}

export const ImageViewer = ({
  src,
  alt = '이미지',
  ...rest
}: ImageViewerProps) => {
  const spotRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles['image-viewer']} {...rest}>
      <TransformWrapper
        minScale={MIN_SCALE}
        maxScale={MAX_SCALE}
        initialScale={1}
        initialPositionX={0}
        initialPositionY={0}
        centerOnInit={true}
      >
        <Controls spotRef={spotRef} />
        <TransformComponent
          wrapperClass={styles['transform-wrapper']}
          contentClass={styles['transform-content']}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className={styles.img} />
          <div
            className={styles.spot}
            style={{
              top: '293px',
              left: '854px',
            }}
            ref={spotRef}
          />
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
};
