import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface UseTimerReturn {
  time: number;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
  formattedTime: string;
}

export interface UseTimerOptions {
  initialTime?: number;
  onExpire?: () => void;
}

export const useTimer = (options: UseTimerOptions = {}): UseTimerReturn => {
  const { initialTime = 180, onExpire } = options;

  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const onExpireRef = useRef<(() => void) | undefined>(onExpire);
  const initialTimeRef = useRef(initialTime);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    initialTimeRef.current = initialTime;
  }, [initialTime]);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTime(initialTimeRef.current);
  }, []);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString()}:${seconds.toString().padStart(2, '0')}`;
  }, [time]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => {
          if (prevTime === 1) {
            setIsRunning(false);
            setTimeout(() => {
              if (onExpireRef.current) {
                onExpireRef.current();
              }
            }, 1000);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  return {
    time,
    formattedTime,
    isRunning,
    start,
    pause,
    reset,
  };
};
