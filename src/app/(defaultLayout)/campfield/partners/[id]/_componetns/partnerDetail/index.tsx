'use client';

import { useState } from 'react';

import { ImageSlider } from '@/app/(defaultLayout)/campfield/partners/[id]/_componetns/ImageSlider';
import { ImageViewer } from '@/app/(defaultLayout)/campfield/partners/[id]/_componetns/imageViewer';
import { MapDialog } from '@/features/common/mapDialog';
import { ShareDialog } from '@/features/common/shareDialog';
import { CategoryExhibitionBanner } from '@/components/banners/categoryExhibitionBanner';
import { IconButton } from '@/components/buttons/iconButton';
import {
  CertificationIcon,
  ClockIcon,
  LocationIcon,
  MapMarkerIcon,
  PhoneIcon,
  ShareIcon,
} from '@/components/icons';

import styles from './PartnerDetail.module.scss';

const mapDialogData = {
  name: '캠핑빌리지',
  address: '서울특별시 강남구 도산대로 123',
  time: '10:00 ~ 20:00',
  phone: '02-1234-5678',
};

interface PartnerDetailData {
  id: string;
  certification: boolean;
  title: string;
  imgs: { id: string; src: string }[];
  desc: string;
  location: string;
  timeline: string;
  tel: string;
  basic: {
    location: string;
    time: string;
    tel: string;
  };
  facility: { id: string; txt: string; icon: string }[];
  available: { id: string; txt: string }[];
  map: string;
}

export interface PartnerDetailProps {
  data: PartnerDetailData;
}

export const PartnerDetail = ({ data }: PartnerDetailProps) => {
  const [isOpenMapDialog, setIsOpenMapDialog] = useState(false);
  const [isOpenShareDialog, setIsOpenShareDialog] = useState(false);

  return (
    <>
      <div className={styles['partners-content-wrap']}>
        <div className={styles['partners-head']}>
          <div className={styles['title-wrap']}>
            {data.certification && (
              <div className={styles.certification}>
                <CertificationIcon />
                지자체 인증 캠핑장
              </div>
            )}
            <div className={styles.title}>{data.title}</div>
            <div className={styles.desc}>{data.desc}</div>
          </div>
          <div className={styles.utils}>
            <IconButton
              type="button"
              className={styles['util-button']}
              onClick={() => {
                setIsOpenMapDialog(true);
              }}
            >
              <MapMarkerIcon />
            </IconButton>
            <IconButton
              type="button"
              className={styles['util-button']}
              onClick={() => {
                setIsOpenShareDialog(true);
              }}
            >
              <ShareIcon />
            </IconButton>
          </div>
        </div>
        <div className={styles['img-wrap']}>
          <ImageSlider
            slides={data.imgs}
            slideComponent={props => (
              <CategoryExhibitionBanner
                {...props}
                alt={props.alt ?? ''}
                className={styles['banner-img']}
              />
            )}
            autoplay={false}
            navigation={true}
            pagination={false}
          />
        </div>
        <div className={styles['info-content-wrap']}>
          <div className={styles['info-content-item']}>
            <div className={styles['info-title']}>기본 정보</div>
            <div className={styles['info-content']}>
              <div className={styles['info-row']}>
                <LocationIcon size="2rem" className={styles.icon} />
                <span className={styles.txt}>{data.basic.location}</span>
              </div>
              <div className={styles['info-row']}>
                <ClockIcon size="2rem" className={styles.icon} />
                <span className={styles.txt}>{data.basic.time}</span>
              </div>
              <div className={styles['info-row']}>
                <PhoneIcon size="2rem" className={styles.icon} />
                <span className={styles.txt}>{data.basic.tel}</span>
              </div>
            </div>
          </div>
          <div className={styles['info-content-item']}>
            <div className={styles['info-title']}>캠핑장 시설 정보</div>
            <div className={styles['info-content']}>
              <div className={styles['facility-list']}>
                {data.facility.map(item => (
                  <div className={styles['facility-item']} key={item.id}>
                    <span
                      className={styles.icon}
                      style={{ backgroundImage: `url(${item.icon})` }}
                    />
                    <span className={styles.txt}>{item.txt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={styles['info-content-item']}>
            <div className={styles['info-title']}>주변 이용가능 시설</div>
            <div className={styles['info-content']}>
              {data.available.map(item => (
                <div className={styles['info-row']} key={item.id}>
                  <span className={styles.txt}>{item.txt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles['info-content-item']}>
            <div className={styles['info-title']}>배치도</div>
            <div className={styles['info-content']}>
              <ImageViewer src={data.map} />
            </div>
          </div>
        </div>
      </div>

      <ShareDialog
        open={isOpenShareDialog}
        onOpenChange={setIsOpenShareDialog}
      />
      <MapDialog
        open={isOpenMapDialog}
        onOpenChange={setIsOpenMapDialog}
        data={mapDialogData}
      />
    </>
  );
};
