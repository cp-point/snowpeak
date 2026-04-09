'use client';

import clsx from 'clsx';

import { CheckIcon } from '@/components/icons';

import styles from './Checkbox.module.scss';
import { useCheckboxGroupContext } from './useCheckboxGroupContext';

import type { ChangeEvent, ComponentPropsWithRef, FocusEvent } from 'react';

export interface CheckboxProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'value'> {
  value?: string;
  size?: 'small' | 'medium' | 'large';
  readOnly?: boolean;
  valid?: boolean;
  invalid?: boolean;
}

export const Checkbox = ({
  size = 'medium',
  name: propName,
  required: propRequired,
  disabled: propDisabled,
  defaultChecked: propDefaultChecked,
  checked: propChecked,
  readOnly: propReadOnly,
  valid: propValid,
  invalid: propInvalid,
  value,
  onFocus,
  onChange,
  className,
  children,
  ...restProps
}: CheckboxProps) => {
  const contextValue = useCheckboxGroupContext();
  const isControlled =
    contextValue?.value !== undefined || propChecked !== undefined;
  const name = contextValue?.name ?? propName;
  const required = contextValue?.required ?? propRequired;
  const disabled = contextValue?.disabled ?? propDisabled;
  const defaultChecked = isControlled
    ? undefined
    : contextValue?.defaultValue
      ? contextValue.defaultValue.some(item => item === value)
      : propDefaultChecked;
  const checked = isControlled
    ? contextValue?.value
      ? contextValue.value.some(item => item === value)
      : propChecked
    : undefined;
  const readOnly = contextValue?.readOnly ?? propReadOnly;
  const valid = contextValue?.valid ?? propValid;
  const invalid = contextValue?.invalid ?? propInvalid;

  const classNames = {
    checkbox: clsx(styles.checkbox, {
      [styles[size]]: size !== 'medium',
      [styles['is-valid']]: valid,
      [styles['is-invalid']]: invalid,
    }),
    input: clsx(styles.input, className),
    img: clsx(styles.img),
    icon: clsx(styles.icon),
    text: clsx(styles.text),
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    if (readOnly) {
      event.target.blur();
      return;
    }

    onFocus?.(event);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (readOnly) {
      event.preventDefault();
      return;
    }

    contextValue?.onValueChange?.(event);
    onChange?.(event);
  };

  return (
    <label className={classNames.checkbox}>
      <input
        type="checkbox"
        name={name}
        value={value}
        required={required}
        disabled={disabled}
        defaultChecked={defaultChecked}
        checked={checked}
        className={classNames.input}
        onFocus={handleFocus}
        onChange={handleChange}
        aria-readonly={readOnly}
        aria-invalid={invalid}
        {...restProps}
      />
      <span className={classNames.img}>
        <CheckIcon className={classNames.icon} />
      </span>
      <span className={classNames.text}>{children}</span>
    </label>
  );
};
