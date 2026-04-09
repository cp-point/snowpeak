'use client';

import { useMemo, useState } from 'react';

import { MultipleDialog } from '@/features/main/multipleDialog';

const initialItems = [
  {
    id: '1',
    title: '설 연휴에 따른 스토어 휴무 안내 1',
    href: '#',
    imgSrc: '/@dummy/img/store-1.jpg',
    isOpen: true,
  },
  {
    id: '2',
    title: '설 연휴에 따른 스토어 휴무 안내 2',
    href: '#',
    imgSrc: '/@dummy/img/store-2.jpg',
    isOpen: true,
  },
  {
    id: '3',
    title: '설 연휴에 따른 스토어 휴무 안내 3',
    href: '#',
    imgSrc: '/@dummy/img/store-3.jpg',
    isOpen: true,
  },
];

export const MainBanner = () => {
  const [items, setItems] = useState(initialItems);
  const isAllClosed = useMemo(() => items.every(item => !item.isOpen), [items]);

  const closeDialogItem = (id: string) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, isOpen: false } : item,
      ),
    );
  };

  return (
    <MultipleDialog
      items={items}
      open={!isAllClosed}
      onOpenChange={open => {
        console.log(open);
      }}
      onClose={({ id, type }) => {
        closeDialogItem(id);
        console.log(id, type);
      }}
    />
  );
};
