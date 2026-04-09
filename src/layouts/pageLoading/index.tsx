'use client';

import { Suspense, useState } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

import { useRouteChange } from '@/libs/hooks/useRouteChange';

import styles from './PageLoading.module.scss';

const FADE_OUT_DELAY = 100;
const LOADING_ANIMATION_DURATION = 0.3;
const ANIMATION = {
  fadeIn: {
    opacity: 1,
    display: 'block',
    transition: {
      duration: LOADING_ANIMATION_DURATION,
    },
  },
  fadeOut: {
    opacity: 0,
    transition: {
      duration: LOADING_ANIMATION_DURATION,
    },
    transitionEnd: {
      display: 'none',
    },
  },
};

export const PageLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const classNames = {
    pageLoading: clsx(styles['page-loading'], isLoading && styles['is-active']),
    spinner: clsx(styles.spinner),
  };

  useRouteChange({
    onStart: () => {
      setIsLoading(true);
    },
    onEnd: () => {
      const timeout = setTimeout(() => {
        setIsLoading(false);
      }, FADE_OUT_DELAY);

      return () => {
        clearTimeout(timeout);
      };
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={isLoading ? ANIMATION.fadeIn : ANIMATION.fadeOut}
      className={classNames.pageLoading}
    >
      <div className={classNames.spinner} />
    </motion.div>
  );
};

export const PageLoadingWrapper = () => {
  return (
    <Suspense>
      <PageLoading />
    </Suspense>
  );
};
