import { useControlled } from '@/libs/hooks/useControlled';

import type { ChangeEvent } from 'react';

export const useCounter = ({
  defaultValue,
  valueProp,
  onChangeProp,
}: {
  defaultValue?: number;
  valueProp?: number;
  onChangeProp?: (value: number) => void;
}) => {
  const [value, setValue] = useControlled({
    stateProp: valueProp,
    initialValue: defaultValue,
  });

  const increment = () => {
    setValue(value ? value + 1 : 1);
    onChangeProp?.(value ? value + 1 : 1);
  };

  const decrement = () => {
    setValue(value ? value - 1 : -1);
    onChangeProp?.(value ? value - 1 : -1);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(Number(event.target.value));
    onChangeProp?.(Number(event.target.value));
  };

  return {
    value,
    onChange,
    increment,
    decrement,
  };
};
