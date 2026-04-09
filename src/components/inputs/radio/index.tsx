import clsx from 'clsx';

import { RadioIcon } from '@/components/icons';

import styles from './Radio.module.scss';
import { useRadioGroupContext } from './useRadioGroupContext';

import type { ChangeEvent, ComponentPropsWithRef, FocusEvent } from 'react';

export interface RadioProps
  extends Omit<ComponentPropsWithRef<'input'>, 'size' | 'value'> {
  value: string;
  size?: 'small' | 'medium' | 'large';
  readOnly?: boolean;
  valid?: boolean;
  invalid?: boolean;
}

export const Radio = ({
  type = 'radio',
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
}: RadioProps) => {
  const contextValue = useRadioGroupContext();
  const isControlled =
    contextValue?.value !== undefined || propChecked !== undefined;
  const name = contextValue?.name ?? propName;
  const required = contextValue?.required ?? propRequired;
  const disabled = contextValue?.disabled ?? propDisabled;
  const defaultChecked = isControlled
    ? undefined
    : contextValue?.defaultValue
      ? contextValue.defaultValue === value
      : propDefaultChecked;
  const checked = isControlled
    ? contextValue
      ? contextValue.value === value
      : propChecked
    : undefined;
  const readOnly = contextValue?.readOnly ?? propReadOnly;
  const valid = contextValue?.valid ?? propValid;
  const invalid = contextValue?.invalid ?? propInvalid;

  const classNames = {
    radio: clsx(styles.radio, {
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

    contextValue?.onValueChange?.(event.target.value);
    onChange?.(event);
  };

  return (
    <label className={classNames.radio}>
      <input
        type={type}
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
        <RadioIcon className={classNames.icon} />
      </span>
      <span className={classNames.text}>{children}</span>
    </label>
  );
};
