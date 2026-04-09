import styles from './SidebarLayout.module.scss';

import type { ReactNode } from 'react';

export const SidebarLayout = ({ children }: { children: ReactNode }) => {
  return <div className={styles['sidebar-layout']}>{children}</div>;
};
