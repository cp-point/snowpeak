import { useContext } from 'react';

import { RadioGroupContext } from './RadioGroup.context';

import type { RadioGroupContextInitialValue } from './RadioGroup.context';

export const useRadioGroupContext = () => {
  const contextValue =
    useContext<RadioGroupContextInitialValue>(RadioGroupContext);

  return contextValue;
};
