'use client';

import { useState } from 'react';
import Image from 'next/image';

import { GalleryIcon } from '@/components/icons';

import { SectionTitle } from '../sectionTitle';
import { ZoneImageDialog } from '../zoneImageDialog';
import styles from './ZoneGroup.module.scss';

interface ZoneGroupProps {
  tabId: string;
}

interface ZoneDetail {
  src: string;
  name: string;
  desc: string;
  images: string[];
}

// 갤러리 모달 더미 이미지 데이터
const zoneGalleryImages = {
  camping: Array(2)
    .fill([
      '/img/campfield/accommodation/zone01-01-pc.webp',
      '/img/campfield/accommodation/zone01-02-pc.webp',
      '/img/campfield/accommodation/zone01-03-pc.webp',
      '/img/campfield/accommodation/zone01-04-pc.webp',
    ])
    .flat(),
  autoCamping: Array(2)
    .fill([
      '/img/campfield/accommodation/zone02-01-pc.webp',
      '/img/campfield/accommodation/zone02-02-pc.webp',
      '/img/campfield/accommodation/zone02-03-pc.webp',
      '/img/campfield/accommodation/zone02-04-pc.webp',
    ])
    .flat(),
  tentSuite: Array(2)
    .fill([
      '/img/campfield/accommodation/zone03-01-pc.webp',
      '/img/campfield/accommodation/zone03-02-pc.webp',
      '/img/campfield/accommodation/zone03-03-pc.webp',
      '/img/campfield/accommodation/zone03-04-pc.webp',
    ])
    .flat(),
  jyubako: Array(2)
    .fill([
      '/img/campfield/accommodation/zone04-01-pc.webp',
      '/img/campfield/accommodation/zone04-02-pc.webp',
      '/img/campfield/accommodation/zone04-03-pc.webp',
      '/img/campfield/accommodation/zone04-04-pc.webp',
    ])
    .flat(),
};

const zoneDetailData = {
  camping: [
    {
      src: '/img/campfield/accommodation/zone01-01-pc.webp',
      name: '캠핑 A',
      desc: '10m X 10m 총 7개의 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 반려견 동반 가능 Zone *유일 | 주차장 가까움<br/>스토어 및 카페&다이닝 가까움 | 냉수 이용 가능한 야외 개수대 있음',
      images: zoneGalleryImages.camping,
    },
    {
      src: '/img/campfield/accommodation/zone01-02-pc.webp',
      name: '캠핑 B',
      desc: '10m X 10m 총 14개의 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 공용 시설 인접<br/>냉수 이용 가능한 야외 개수대 있음',
      images: zoneGalleryImages.camping,
    },
    {
      src: '/img/campfield/accommodation/zone01-03-pc.webp',
      name: '캠핑 C',
      desc: '10m X 10m 총 14개의 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 공용 시설 가장 인접',
      images: zoneGalleryImages.camping,
    },
    {
      src: '/img/campfield/accommodation/zone01-04-pc.webp',
      name: '캠핑 D',
      desc: '10m X 10m 총 7개의 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 공용 시설 인접<br/>가장 위에 위치하여 높은 개방감 | 주차장과 가장 멂',
      images: zoneGalleryImages.camping,
    },
  ],
  autoCamping: [
    {
      src: '/img/campfield/accommodation/zone02-01-pc.webp',
      name: '오토캠핑 01',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>도로 및 진입로 인접',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-02-pc.webp',
      name: '오토캠핑 02',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>도로 및 진입로 인접',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-03-pc.webp',
      name: '오토캠핑 03',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>산으로 둘러싸여 프라이빗 함｜ A/B 사이트보다 높은 단에 위치',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-04-pc.webp',
      name: '오토캠핑 04',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>산으로 둘러싸여 프라이빗 함｜ A/B 사이트보다 높은 단에 위치',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-04-pc.webp',
      name: '오토캠핑 05',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>산으로 둘러싸여 프라이빗 함｜ A/B 사이트보다 높은 단에 위치',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-04-pc.webp',
      name: '오토캠핑 06',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>산으로 둘러싸여 프라이빗 함｜ A/B 사이트보다 높은 단에 위치',
      images: zoneGalleryImages.autoCamping,
    },
    {
      src: '/img/campfield/accommodation/zone02-04-pc.webp',
      name: '오토캠핑 07',
      desc: '8m X 6m 캠핑 사이트 | 구획 있음 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 캠핑장 내 높은 지면에 위치, 높은 개방감<br/>산으로 둘러싸여 프라이빗 함｜ A/B 사이트보다 높은 단에 위치',
      images: zoneGalleryImages.autoCamping,
    },
  ],
  tentSuite: [
    {
      src: '/img/campfield/accommodation/zone03-01-pc.webp',
      name: '텐트 스위트 01',
      desc: '8m X 7m 데크와 옆 잔디 일부 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 빈손 캠핑 가능 | 높은 개방감<br/>차량 진입 입구 인접 | 공용시설과 떨어진 위치',
      images: zoneGalleryImages.tentSuite,
    },
    {
      src: '/img/campfield/accommodation/zone03-02-pc.webp',
      name: '텐트 스위트 02',
      desc: '8m X 7m 데크와 옆 잔디 일부 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 빈손 캠핑 가능 | 높은 개방감<br/>차량 진입 입구 인접 | 공용시설과 떨어진 위치',
      images: zoneGalleryImages.tentSuite,
    },
    {
      src: '/img/campfield/accommodation/zone03-03-pc.webp',
      name: '텐트 스위트 03',
      desc: '8m X 7m 데크와 옆 잔디 일부 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 빈손 캠핑 가능 | 높은 개방감<br/>차량 진입 입구와 떨어진 위치 | 공용시설 인접',
      images: zoneGalleryImages.tentSuite,
    },
    {
      src: '/img/campfield/accommodation/zone03-04-pc.webp',
      name: '텐트 스위트 04',
      desc: '8m X 7m 데크와 옆 잔디 일부 | 사이트별 콘센트 있음<br/>사이트별 소화기 있음 | 빈손 캠핑 가능 | 높은 개방감<br/>차량 진입 입구와 떨어진 위치 | 공용시설 인접',
      images: zoneGalleryImages.tentSuite,
    },
  ],
  jyubako: [
    {
      src: '/img/campfield/accommodation/zone04-01-pc.webp',
      name: '쥬바코 01',
      desc: '일출을 감상할 수 있는 동쪽 방향의 객실로 탁 트인 시야를 볼 수 있습니다.<br />아침의 상쾌한 공기와 따뜻한 햇볕 속에서 자연 속 재충전의 시간을 가져보세요.<br />주변의 낮은 언덕과 열린 풍경으로 시원한 전경을 제공합니다.',
      images: zoneGalleryImages.jyubako,
    },
    {
      src: '/img/campfield/accommodation/zone04-02-pc.webp',
      name: '쥬바코 02',
      desc: '가장 안쪽 숲길 끝에 위치하여 완벽한 프라이버시를 보장하는 객실입니다.<br />울창한 나무들로 둘러싸여 있어, 캠핑의 낭만을 고스란히 느낄 수 있습니다.<br />도시의 소음에서 벗어나 자연의 소리를 가득 느껴보세요.',
      images: zoneGalleryImages.jyubako,
    },
    {
      src: '/img/campfield/accommodation/zone04-03-pc.webp',
      name: '쥬바코 03',
      desc: '캠핑장 입구 가까이에 위치해 접근성이 뛰어나며 가족 단위 캠핑객에게 적합합니다.<br />아이들이 뛰어놀 수 있는 넓은 마당과 함께 안전하게 즐길 수 있는 구조로 설계되었습니다.<br />저녁에는 야외데크에서 가족과 특별한 추억을 만들 수 있습니다.',
      images: zoneGalleryImages.jyubako,
    },
    {
      src: '/img/campfield/accommodation/zone04-04-pc.webp',
      name: '쥬바코 04',
      desc: '일출을 감상할 수 있는 동쪽 방향의 객실로 탁 트인 시야를 볼 수 있습니다.<br />아침의 상쾌한 공기와 따뜻한 햇볕 속에서 자연 속 재충전의 시간을 가져보세요.<br />주변의 낮은 언덕과 열린 풍경으로 시원한 전경을 제공합니다.',
      images: zoneGalleryImages.jyubako,
    },
  ],
};

export const ZoneGroup = ({ tabId }: ZoneGroupProps) => {
  const [isOpenZoneImageDialog, setIsOpenZoneImageDialog] = useState(false);
  const zoneDetail = zoneDetailData[tabId as keyof typeof zoneDetailData];
  const [selectedZoneDetail, setSelectedZoneDetail] = useState<ZoneDetail>();
  const isJyubako = tabId === 'jyubako';

  return (
    <div>
      <SectionTitle>{isJyubako ? '객실 소개' : '사이트 소개'}</SectionTitle>
      <ul className={styles['zone-list']}>
        {zoneDetail.map(item => (
          <li key={item.name} className={styles['zone-item']}>
            <button
              type="button"
              className={styles['img-wrap']}
              onClick={() => {
                setIsOpenZoneImageDialog(true);
                setSelectedZoneDetail(item);
              }}
            >
              <Image src={item.src} alt={item.name} width={940} height={588} />
              <span className={styles['gallery-icon']}>
                <GalleryIcon size="4rem" />
              </span>
            </button>
            <div className={styles['text-wrap']}>
              <div className={styles['zone-name']}>{item.name}</div>
              <p
                className={styles['zone-desc']}
                dangerouslySetInnerHTML={{
                  __html: item.desc,
                }}
              />
            </div>
          </li>
        ))}
      </ul>

      {/* 객실 갤러리 모달 */}
      {selectedZoneDetail && (
        <ZoneImageDialog
          key={selectedZoneDetail.name}
          open={isOpenZoneImageDialog}
          onOpenChange={setIsOpenZoneImageDialog}
          data={selectedZoneDetail}
        />
      )}
    </div>
  );
};
