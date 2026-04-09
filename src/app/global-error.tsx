'use client';

import { Button } from '@/components/buttons/button';

import styles from './global-error.module.scss';

const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  console.error('error: ', error);
  const handleClick = () => {
    reset();
  };

  return (
    <html lang="ko">
      <body>
        <div className={styles.wrapper}>
          <h1 className="hide">스노우피크</h1>
          <div className={styles.container}>
            <h2 className={styles.title}>ERROR</h2>
            <p className={styles.description}>
              예기치 않은 오류가 발생했습니다.
              <br />
              잠시 후 다시 시도해 주세요.
            </p>
            <div className={styles.actions}>
              <Button onClick={handleClick} block className={styles.button}>
                홈으로
              </Button>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
