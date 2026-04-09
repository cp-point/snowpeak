import { useState } from 'react';
import clsx from 'clsx';

import styles from './RadioGroup.module.scss';
import { RadioGroupProvider } from './RadioGroup.provider';

import type { ComponentPropsWithRef } from 'react';
import type { RadioGroupContextValue } from './RadioGroup.context';

type OmittedRadioGroupTypes = 'defaultValue';

export type RadioGroupElementProps = Omit<
  ComponentPropsWithRef<'span'>,
  OmittedRadioGroupTypes
>;

export interface RadioGroupProps
  extends RadioGroupElementProps,
    RadioGroupContextValue {
  direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  align?: 'left' | 'center' | 'right' | 'between' | 'around' | 'evenly';
  block?: boolean;
  gap?: boolean;
}

export const RadioGroup = ({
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
  direction = 'row',
  className,
  children,
  ...restProps
}: RadioGroupProps) => {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? '',
  );

  const currentValue = isControlled ? value : uncontrolledValue;

  const handleValueChange = (newValue: string) => {
    onValueChange?.(newValue);

    // uncontrolled 컴포넌트일 때만 내부 상태 업데이트
    if (!isControlled) {
      setUncontrolledValue(newValue);
    }
  };

  const classNames = {
    radioGroup: clsx(
      styles['radio-group'],
      {
        [styles[`is-${direction}`]]: direction !== 'row',
      },
      className,
    ),
  };

  return (
    <span className={classNames.radioGroup} {...restProps}>
      <RadioGroupProvider
        defaultValue={isControlled ? undefined : defaultValue}
        value={currentValue}
        name={name}
        required={required}
        disabled={disabled}
        valid={valid}
        invalid={invalid}
        readOnly={readOnly}
        onValueChange={handleValueChange}
      >
        {children}
      </RadioGroupProvider>
    </span>
  );
};
