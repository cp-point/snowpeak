'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';

import { MinusIcon, PlusIcon } from '@/components/icons';

import styles from './AccommodationImageViewer.module.scss';

import type { RefObject } from 'react';
import type { ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';

const MIN_SCALE = 1;
const MAX_SCALE = 8;

interface ControlsProps extends ReactZoomPanPinchContentRef {
  spotRef: RefObject<HTMLDivElement | null>;
  focus?: {
    top: number;
    left: number;
    zoom: number;
  };
}

const Controls = ({
  focus,
  spotRef,
  zoomIn,
  zoomOut,
  instance,
  zoomToElement,
}: ControlsProps) => {
  const [scale, setScale] = useState(1);

  const onZoomIn = () => {
    zoomIn();
  };

  const onZoomOut = () => {
    zoomOut();
  };

  useEffect(() => {
    setTimeout(() => {
      if (spotRef.current) {
        zoomToElement(spotRef.current, focus?.zoom, 0);
      }
    }, 300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instance]);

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

interface AccommodationImageViewerProps {
  src: string;
  alt?: string;
  focus?: {
    top: number;
    left: number;
    zoom: number;
  };
}

export const AccommodationImageViewer = ({
  src,
  alt = '이미지',
  focus,
  ...rest
}: AccommodationImageViewerProps) => {
  const spotRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles['image-viewer']} {...rest}>
      <TransformWrapper
        minScale={MIN_SCALE}
        maxScale={MAX_SCALE}
        centerOnInit={true}
      >
        {utils => (
          <React.Fragment>
            <Controls focus={focus} spotRef={spotRef} {...utils} />
            <TransformComponent
              wrapperClass={styles['transform-wrapper']}
              contentClass={styles['transform-content']}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} className={styles.img} />
              <div
                className={styles.spot}
                style={{
                  top: focus?.top,
                  left: focus?.left,
                }}
                ref={spotRef}
              />
            </TransformComponent>
          </React.Fragment>
        )}
      </TransformWrapper>
    </div>
  );
};
