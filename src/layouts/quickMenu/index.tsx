import styles from './QuickMenu.module.scss';
import { LinkButton } from './LinkButton.ui';
import { UpScrollButton } from './UpScrollButton.ui';

export const QuickMenu = () => {
  return (
    <div className={styles['quick-menu']}>
      <LinkButton />
      <UpScrollButton />
    </div>
  );
};
