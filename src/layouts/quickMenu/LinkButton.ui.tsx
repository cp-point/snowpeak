'use client';

import Link from 'next/link';

import { LinkArrow } from '@/components/icons';

import styles from './QuickMenu.module.scss';
import { useQuickMenuLinkStore } from './useQuickMenuLinkStore';

export const LinkButton = () => {
  const { quickMenuLinkData } = useQuickMenuLinkStore();
  const { href, isExternal, isOpen, buttonText } = quickMenuLinkData;

  if (!isOpen || !href) {
    return null;
  }

  return isExternal ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles['link-button']}
    >
      <LinkArrow />
      <span className={styles.text}>{buttonText}</span>
    </a>
  ) : (
    <Link href={href} className={styles['link-button']}>
      <LinkArrow />
      <span className={styles.text}>{buttonText}</span>
    </Link>
  );
};
