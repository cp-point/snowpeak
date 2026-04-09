'use client';

import { useEffect, useRef, useState } from 'react';
import {
  autoUpdate,
  flip,
  offset,
  shift,
  useFloating,
} from '@floating-ui/react';
import clsx from 'clsx';
import { format as formatDate, isValid, parse as parseDate } from 'date-fns';

import { Calendar } from '@/components/calendar';
import { TextField } from '@/components/inputs/textField';
import { useOnClickOutside } from '@/libs/hooks';

import styles from './Datepicker.module.scss';

import type { CalendarProps } from '@/components/calendar';
import type { TextFieldProps } from '@/components/inputs/textField';

export interface DatepickerProps
  extends Omit<TextFieldProps, 'value' | 'defaultValue' | 'onChange'> {
  value?: Date;
  defaultValue?: Date;
  format?: string;
  onValueChange?: (value: Date) => void;
  textFieldProps?: TextFieldProps;
  calendarProps?: CalendarProps<'single'>;
}

export const Datepicker = ({
  size = 'medium',
  variant = 'default',
  readOnly,
  block,
  valid,
  invalid,
  value,
  defaultValue,
  format = 'yyyy-MM-dd',
  onValueChange,
  className,
  textFieldProps,
  calendarProps,
  ...rest
}: DatepickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [controlledValue, setControlledValue] = useState(defaultValue);
  const [inputValue, setInputValue] = useState(
    defaultValue ? formatDate(defaultValue, format) : '',
  );
  const currentValue = value ?? controlledValue;
  const containerClassName = block ? styles.block : undefined;

  const calendarRef = useRef<HTMLDivElement>(null);
  useOnClickOutside({
    refs: calendarRef,
    callback: () => {
      setIsOpen(false);
    },
  });

  const classNames = {
    ['text-field']: clsx(styles['text-field'], className),
  };

  const { refs, floatingStyles } = useFloating({
    placement: 'bottom-start',
    open: isOpen,
    onOpenChange: setIsOpen,
    whileElementsMounted: autoUpdate,
    middleware: [offset(4), flip(), shift()],
  });

  const handleInputFocus = () => {
    if (readOnly) return;
    setIsOpen(true);
  };

  const handleInputChange = (text: string) => {
    const parsedDate = parseDate(text, format, new Date());

    setInputValue(text);

    if (isValid(parsedDate)) {
      setControlledValue(parsedDate);
      onValueChange?.(parsedDate);
    }
  };

  useEffect(() => {
    if (value !== undefined) {
      setControlledValue(value);
      setInputValue(formatDate(value, format));
    }
  }, [value, format]);

  return (
    <div className={containerClassName} ref={refs.setReference} {...rest}>
      <TextField
        size={size}
        variant={variant}
        readOnly={readOnly}
        block={block}
        valid={valid}
        invalid={invalid}
        value={inputValue}
        onChange={event => {
          handleInputChange(event.target.value);
        }}
        onFocus={handleInputFocus}
        className={classNames['text-field']}
        {...textFieldProps}
      />
      {isOpen && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          className={styles.calendar}
        >
          <Calendar
            mode="single"
            selected={currentValue}
            onSelect={(date: Date | undefined) => {
              if (readOnly || !date) return;

              setControlledValue(date);
              setInputValue(formatDate(date, format));
              onValueChange?.(date);
              setIsOpen(false);
            }}
            ref={calendarRef}
            {...calendarProps}
          />
        </div>
      )}
    </div>
  );
};
