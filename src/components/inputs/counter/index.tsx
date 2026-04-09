import { useCounter } from './useCounter';

import type { ComponentPropsWithRef } from 'react';

export interface CounterProps
  extends Omit<ComponentPropsWithRef<'input'>, 'value' | 'onChange'> {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export const Counter = ({
  defaultValue = 0,
  value: valueProp,
  onChange: onChangeProp,
  ...restProps
}: CounterProps) => {
  const { value, onChange, increment, decrement } = useCounter({
    defaultValue,
    valueProp,
    onChangeProp,
  });

  return (
    <span>
      <button type="button" onClick={increment}>
        +
      </button>
      <input type="number" value={value} onChange={onChange} {...restProps} />
      <button type="button" onClick={decrement}>
        -
      </button>
    </span>
  );
};
