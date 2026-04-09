'use client';

import { useState } from 'react';
import clsx from 'clsx';

import styles from './CheckboxGroup.module.scss';
import { CheckboxGroupProvider } from './CheckboxGroup.provider';

import type { ChangeEvent, ComponentPropsWithRef } from 'react';
import type {
  CheckboxGroupContextValue,
  CheckboxGroupValue,
} from './CheckboxGroup.context';

type OmittedCheckboxGroupTypes = 'defaultValue';

export type CheckboxGroupElementProps = Omit<
  ComponentPropsWithRef<'span'>,
  OmittedCheckboxGroupTypes
>;

export interface CheckboxGroupProps
  extends CheckboxGroupElementProps,
    Omit<CheckboxGroupContextValue, 'onValueChange'> {
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  align?: 'left' | 'center' | 'right' | 'between' | 'around' | 'evenly';
  block?: boolean;
  gap?: boolean;
  onValueChange?: (value: CheckboxGroupValue[]) => void;
}

export const CheckboxGroup = ({
  // context props
  name,
  defaultValue,
  value,
  readOnly,
  disabled,
  valid,
  invalid,
  onValueChange,
  required,

  // span props
  className,
  children,
  ...rest
}: CheckboxGroupProps) => {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? [],
  );

  const currentValue = isControlled ? value : uncontrolledValue;

  const onControlledValueChange = (event: ChangeEvent<HTMLInputElement>) => {
    const isChecked = event.target.checked;
    const targetValue = event.target.value;
    const newValue = isChecked
      ? [...currentValue, targetValue]
      : currentValue.filter(item => item !== targetValue);

    onValueChange?.(newValue);

    // uncontrolled 컴포넌트일 때만 내부 상태 업데이트
    if (!isControlled) {
      setUncontrolledValue(newValue);
    }
  };

  const classNames = {
    checkboxGroup: clsx(styles['checkbox-group'], className),
  };

  return (
    <span className={classNames.checkboxGroup} {...rest}>
      <CheckboxGroupProvider
        defaultValue={defaultValue}
        value={currentValue}
        name={name}
        required={required}
        disabled={disabled}
        valid={valid}
        invalid={invalid}
        readOnly={readOnly}
        onValueChange={onControlledValueChange}
      >
        {children}
      </CheckboxGroupProvider>
    </span>
  );
};
