import clsx from 'clsx';

import styles from './GuideList.module.scss';

export interface GuideListItem {
  content: React.ReactNode;
  showDash?: boolean;
}

export interface GuideItem {
  title: string;
  items: GuideListItem[];
}

export interface GuideListProps {
  guideItems: GuideItem[];
  className?: string;
  titleClassName?: string;
  listStyle?: React.CSSProperties;
  wrapStyle?: React.CSSProperties;
}

export const GuideList = ({
  guideItems,
  className,
  listStyle,
  wrapStyle,
}: GuideListProps) => {
  return (
    <div className={clsx(styles['guide-container'], className)}>
      {guideItems.map((guide, guideIdx) => (
        <div key={guideIdx} className={styles['guide-wrap']} style={wrapStyle}>
          <p className={styles['guide-title']}>{clsx(guide.title)}</p>
          <ul className={styles['guide-list']} style={listStyle}>
            {guide.items.map((item, itemIdx) => (
              <li key={itemIdx} className={styles['guide-list-item']}>
                {item.showDash !== false && <span>-</span>}
                <span>{item.content}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
