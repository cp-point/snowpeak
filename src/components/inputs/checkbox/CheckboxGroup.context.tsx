import { createContext } from 'react';

import type { CheckboxProps } from '.';
import type { ChangeEvent } from 'react';

export type CheckboxGroupValue = CheckboxProps['value'];

export interface CheckboxGroupContextValue {
  name?: string;
  required?: boolean;
  disabled?: boolean;
  defaultValue?: CheckboxGroupValue[];
  value?: CheckboxGroupValue[];
  readOnly?: boolean;
  valid?: boolean;
  invalid?: boolean;
  onValueChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export type CheckboxGroupContextInitialValue = CheckboxGroupContextValue | null;

export const CheckboxGroupContext =
  createContext<CheckboxGroupContextInitialValue>(null);
