'use client';

import clsx from 'clsx';
import { browserName, deviceType, osName } from 'react-device-detect';

import { convertStateClasses } from '@/libs/css';
import { useIsomorphicLayoutEffect } from '@/libs/hooks';

import styles from './Wrapper.module.scss';

import type { ComponentPropsWithRef } from 'react';

import '@/styles/global/index.scss';

export const Wrapper = ({
  className,
  children,
  ...rest
}: ComponentPropsWithRef<'div'>) => {
  const classNames = clsx(styles.wrapper, className);

  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add(
      convertStateClasses(deviceType),
      convertStateClasses(browserName),
      convertStateClasses(osName),
    );
  }, []);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
