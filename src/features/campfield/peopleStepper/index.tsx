'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

import { MinusIcon, PlusIcon } from '@/components/icons';

import styles from './PeopleStepper.module.scss';

import type { ChangeEvent, ComponentPropsWithRef } from 'react';

export interface PeopleStepperProps
  extends Omit<
    ComponentPropsWithRef<'input'>,
    'size' | 'value' | 'defaultValue'
  > {
  size?: 'small' | 'medium';
  defaultValue?: number;
  value?: number;
  valid?: boolean;
  invalid?: boolean;
  min?: number;
  max?: number;
  step?: number;
  readOnly?: boolean;
  onValueChange?: (value: number) => void;
}

export const PeopleStepper = ({
  size = 'medium',
  readOnly,
  disabled,
  valid,
  invalid,
  defaultValue,
  value,
  min = 0,
  max = 10,
  step = 1,
  onValueChange,
  className,
  ...rest
}: PeopleStepperProps) => {
  const [controlledValue, setControlledValue] = useState(defaultValue ?? 0);
  const currentValue = value ?? controlledValue;

  const classNames = {
    stepper: clsx(
      styles.stepper,
      {
        [styles[size]]: size !== 'medium',
        [styles['is-valid']]: valid,
        [styles['is-invalid']]: invalid,
      },
      className,
    ),
    button: styles.button,
    input: styles.input,
  };

  const handleDecrease = () => {
    if (readOnly) return;

    const newValue = Math.max(currentValue - step, min);
    setControlledValue(newValue);
    onValueChange?.(newValue);
  };

  const handleIncrease = () => {
    if (readOnly) return;

    const newValue = Math.min(currentValue + step, max);
    setControlledValue(newValue);
    onValueChange?.(newValue);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (readOnly) {
      event.preventDefault();
      return;
    }

    const newValue = Math.min(Math.max(Number(event.target.value), min), max);
    setControlledValue(newValue);
    onValueChange?.(newValue);
  };

  useEffect(() => {
    if (value !== undefined) {
      setControlledValue(value);
    }
  }, [value]);

  return (
    <div className={classNames.stepper}>
      <button
        type="button"
        className={classNames.button}
        onClick={handleDecrease}
        disabled={disabled ?? readOnly ?? currentValue <= min}
        aria-label="빼기"
      >
        <MinusIcon />
      </button>
      <input
        type="number"
        className={classNames.input}
        value={currentValue}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
        tabIndex={-1}
        readOnly={readOnly}
        disabled={disabled}
        aria-invalid={invalid}
        {...rest}
      />
      <span className={styles.unit}>명</span>
      <button
        type="button"
        className={classNames.button}
        onClick={handleIncrease}
        disabled={disabled ?? readOnly ?? currentValue >= max}
        aria-label="더하기"
      >
        <PlusIcon />
      </button>
    </div>
  );
};
