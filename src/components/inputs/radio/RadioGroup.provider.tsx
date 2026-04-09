import { RadioGroupContext } from './RadioGroup.context';

import type { ReactNode } from 'react';
import type { RadioGroupContextValue } from './RadioGroup.context';

export interface RadioGroupProviderProps extends RadioGroupContextValue {
  children: ReactNode;
}

export const RadioGroupProvider = ({
  defaultValue,
  value,
  name,
  required,
  disabled,
  valid,
  invalid,
  readOnly,
  onValueChange,
  children,
}: RadioGroupProviderProps) => {
  const contextValue = {
    name,
    required,
    disabled,
    defaultValue,
    value,
    valid,
    invalid,
    readOnly,
    onValueChange,
  };

  return (
    <RadioGroupContext.Provider value={contextValue}>
      {children}
    </RadioGroupContext.Provider>
  );
};
