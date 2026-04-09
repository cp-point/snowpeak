import Image from 'next/image';

import styles from './EventList.module.scss';

import type { Route } from 'next';

export interface EventItem {
  id: string;
  image: string;
  title: string;
  date: string;
  href: Route;
}

export const EventList = ({ items }: { items: EventItem[] }) => {
  return (
    <div className={styles.container}>
      {items.map(item => (
        <div key={item.id} className={styles.item}>
          <figure className={styles.figure}>
            <Image
              priority
              src={item.image}
              width={484}
              height={214}
              alt={item.title}
              className={styles.img}
            />
            <p className={styles.title}>{item.title}</p>
            <p className={styles.date}>{item.date}</p>
          </figure>
        </div>
      ))}
    </div>
  );
};
