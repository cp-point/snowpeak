import { useMemo } from 'react';

import { CheckboxGroupContext } from './CheckboxGroup.context';

import type { ReactNode } from 'react';
import type { CheckboxGroupContextValue } from './CheckboxGroup.context';

export interface CheckboxGroupProviderProps extends CheckboxGroupContextValue {
  children: ReactNode;
}

export const CheckboxGroupProvider = ({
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
}: CheckboxGroupProviderProps) => {
  const contextValue = useMemo(() => {
    return {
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
  }, [
    name,
    required,
    disabled,
    defaultValue,
    value,
    valid,
    invalid,
    readOnly,
    onValueChange,
  ]);

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      {children}
    </CheckboxGroupContext.Provider>
  );
};
