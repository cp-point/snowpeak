import { useState } from 'react';

import type { ChangeEvent } from 'react';
import type { CheckboxGroupValue } from '@/components/inputs/checkbox/CheckboxGroup.context';

export const useCheckboxGroup = ({
  initialValue = [],
}: {
  initialValue: CheckboxGroupValue[];
}) => {
  const [value, setValue] = useState(initialValue);

  const onValueChange = (targetEvent: ChangeEvent<HTMLInputElement>) => {
    setValue(prevValue => {
      const isChecked = targetEvent.target.checked;
      const targetValue = targetEvent.target.value;

      return isChecked
        ? [...prevValue, targetValue]
        : prevValue.filter(item => item !== targetValue);
    });
  };

  return { value, onValueChange };
};
