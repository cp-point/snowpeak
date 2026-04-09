import styles from './PageIntro.module.scss';

export const PageIntro = () => {
  return (
    <div className={styles['page-intro']}>
      <p className={styles.main}>
        아침과 저녁, 봄에서 겨울까지 <br className="visible-mob" />
        사시사철 다른 풍경을 보여주는 곳.
      </p>
      <p className={styles.sub}>
        자연의 변화를 눈으로 보고, 몸으로 느끼는 것은{' '}
        <br className="visible-mob" />
        이곳에서의 경험을 더욱 잊지 못할 기억으로 남게 합니다.
        <br />
        군더더기 없는 공간에서 자연을 오롯이 느낄 수 있는 쥬바코, 스노우피크의
        기어들을 체험할 수 있는 텐트 스위트, 구획이 없는 캠핑 사이트,{' '}
        <br className="visible-pc" />
        자연과 연결되는 체험 프로그램도 즐길 수 있습니다.
      </p>
    </div>
  );
};
