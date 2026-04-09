'use client';

import { useEffect } from 'react';
import clsx from 'clsx';
import { Swiper } from 'swiper';
import { Navigation } from 'swiper/modules';

import styles from './NewProducts.module.scss';

import type { ComponentPropsWithRef } from 'react';

export interface NewProductsProps extends ComponentPropsWithRef<'div'> {
  editorContent: TrustedHTML | string;
}

export const NewProducts = ({
  editorContent,
  className,
  ...rest
}: NewProductsProps) => {
  const classNames = clsx(
    styles['new-products'],
    'board-editor-content',
    className,
  );

  useEffect(() => {
    new Swiper('.products-swiper', {
      loop: true,
      modules: [Navigation],
      navigation: {
        nextEl: '.products-swiper .swiper-button-next',
        prevEl: '.products-swiper .swiper-button-prev',
      },
    });
  }, []);

  return (
    <div
      className={classNames}
      dangerouslySetInnerHTML={{ __html: editorContent }}
      {...rest}
    />
  );
};
