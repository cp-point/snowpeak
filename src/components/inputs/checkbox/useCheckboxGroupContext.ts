import { useContext } from 'react';

import { CheckboxGroupContext } from './CheckboxGroup.context';

import type { CheckboxGroupContextInitialValue } from './CheckboxGroup.context';

export const useCheckboxGroupContext = () => {
  const contextValue =
    useContext<CheckboxGroupContextInitialValue>(CheckboxGroupContext);

  return contextValue;
};
