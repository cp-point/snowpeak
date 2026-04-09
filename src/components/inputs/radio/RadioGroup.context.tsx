import { createContext } from 'react';

import type { RadioProps } from '.';

type RadioValue = RadioProps['value'];

export interface RadioGroupContextValue {
  name?: string;
  required?: boolean;
  disabled?: boolean;
  defaultValue?: RadioValue;
  value?: RadioValue;
  readOnly?: boolean;
  valid?: boolean;
  invalid?: boolean;
  onValueChange?: (value: RadioValue) => void;
}

export type RadioGroupContextInitialValue = RadioGroupContextValue | null;

export const RadioGroupContext =
  createContext<RadioGroupContextInitialValue>(null);
