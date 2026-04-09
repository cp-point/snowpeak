'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { Arrow } from '@/components/icons';

import styles from './ReadMore.module.scss';

import type { ReadMoreProps } from './ReadMore.types';

export const ReadMore = ({ children, className, ...rest }: ReadMoreProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const contentHeight = contentRef.current.scrollHeight;
    setShowButton(contentHeight > 300);

    if (!isExpanded) {
      contentRef.current.style.height = '300px';
    } else {
      contentRef.current.style.height = contentHeight.toString() + 'px';
    }
  }, [isExpanded, children]);

  const toggleExpand = () => {
    setIsExpanded(prev => !prev);
  };

  const classNames = {
    container: clsx(styles['read-more'], className),
    content: clsx(styles.content, {
      [styles['is-collapsed']]: !isExpanded,
    }),
    button: clsx(styles.button, {
      [styles['is-expanded']]: isExpanded,
    }),
  };

  return (
    <div className={classNames.container} {...rest}>
      <div ref={contentRef} className={classNames.content}>
        {children}
      </div>
      {showButton && (
        <button
          type="button"
          className={classNames.button}
          onClick={toggleExpand}
        >
          {isExpanded ? '상세정보 접기' : '상세정보 더보기'}
          <Arrow direction={isExpanded ? 'up' : 'down'} />
        </button>
      )}
    </div>
  );
};
