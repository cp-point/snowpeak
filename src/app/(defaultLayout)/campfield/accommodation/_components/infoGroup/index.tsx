import Image from 'next/image';

import styles from './InfoGroup.module.scss';

interface InfoGroupProps {
  data: {
    label: string;
    labelEn: string;
    description: string;
    image: string;
    conveniences: {
      label: string;
      value: string;
    }[];
  };
}

export const InfoGroup = ({ data }: InfoGroupProps) => {
  return (
    <div>
      <article>
        <figure className={styles.figure}>
          <Image
            priority
            src={data.image}
            alt={data.label}
            width={1400}
            height={520}
          />
        </figure>
        <div className={styles['text-wrap']}>
          <h3 className={styles.title}>
            {data.label}
            <span className={styles['title-en']}> {data.labelEn}</span>
          </h3>
          <p
            className={styles.desc}
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        </div>
      </article>
      <div className={styles.info}>
        <dl>
          {data.conveniences.map(convenience => (
            <div key={convenience.label} className={styles['info-item']}>
              <dt>{convenience.label}</dt>
              <dd dangerouslySetInnerHTML={{ __html: convenience.value }} />
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};
