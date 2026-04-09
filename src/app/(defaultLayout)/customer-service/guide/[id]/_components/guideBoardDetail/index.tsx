import { DownloadIcon } from '@/components/icons';
import { Tag } from '@/components/others/tag';

import styles from './GuideBoardDetail.module.scss';

export interface GuideFileListData {
  id: string;
  name: string;
  downloadUrl: string;
}

export interface GuideBoardDetailData {
  title: string;
  date: string;
  videoSrc: string;
  fileList: GuideFileListData[];
}

export interface GuideBoardDetailProps {
  data: GuideBoardDetailData;
}

export const GuideBoardDetail = ({ data }: GuideBoardDetailProps) => {
  return (
    <>
      <div className={styles.header}>
        <Tag size="small" className={styles.tag}>
          제품 관리법
        </Tag>
        <h3 className={styles.title}>{data.title}</h3>
        <span className={styles.date}>{data.date}</span>
      </div>
      <div className={styles['video-container']}>
        <iframe
          src={data.videoSrc}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className={styles['file-container']}>
        <span className={styles['file-title']}>첨부 파일</span>
        <ul className={styles['file-list']}>
          {data.fileList.map(item => (
            <li key={item.id} className={styles['file-item']}>
              <button type="button" className={styles['file-button']}>
                <span className={styles['file-name']}>{item.name}</span>
                <DownloadIcon size="1.6rem" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
