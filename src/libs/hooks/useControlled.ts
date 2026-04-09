'use client';

import { useRef, useState } from 'react';

export const useControlled = <T>({
  stateProp,
  initialValue,
}: {
  stateProp: T | undefined;
  initialValue: T | undefined;
}) => {
  const [state, setState] = useState(initialValue);
  const { current: isControlled } = useRef(stateProp !== undefined);

  const value = isControlled ? stateProp : state;
  const setValue = (newState: T) => {
    if (!isControlled) {
      setState(newState);
    }
  };

  return [value, setValue] as const;
};
