'use client';

import { useRef, useState } from 'react';
import {
  Content,
  Icon,
  Portal,
  Root,
  Trigger,
  Value,
  Viewport,
} from '@radix-ui/react-select';
import clsx from 'clsx';

import { Arrow } from '@/components/icons';
import { toString } from '@/libs/compat/toString';

import styles from './Select.module.scss';

import type { SelectProps as RadixSelectProps } from '@radix-ui/react-select';
import type { FocusEvent } from 'react';

export interface SelectProps extends Omit<RadixSelectProps, 'className'> {
  block?: boolean;
  size?: 'xsmall' | 'small' | 'medium' | 'large';
  variant?: 'default' | 'underline';
  name?: string;
  readOnly?: boolean;
  valid?: boolean;
  invalid?: boolean;
  placeholder?: string;
  className?: string;
  onChange?: (event: { target: { value: string; name?: string } }) => void;
  onBlur?: (event: FocusEvent<HTMLButtonElement>) => void;
}

export const Select = ({
  value,
  defaultValue,
  block,
  valid,
  invalid,
  readOnly,
  size = 'medium',
  variant = 'default',
  placeholder,
  className,
  children,
  onChange,
  onValueChange,
  name,
  ...rest
}: SelectProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [triggerWidth, setTriggerWidth] = useState<number | undefined>();
  const triggerWidthRem = triggerWidth
    ? `${toString(triggerWidth / 10)}rem`
    : undefined;

  const classNames = {
    trigger: clsx(
      styles.trigger,
      {
        [styles.block]: block,
        [styles[size]]: size !== 'medium',
        [styles[variant]]: variant !== 'default',
        [styles['is-valid']]: valid,
        [styles['is-invalid']]: invalid,
      },
      className,
    ),
    content: clsx(styles.content, {
      [styles[size]]: size !== 'medium',
    }),
  };

  const handleValueChange = (newValue: string) => {
    onChange?.({ target: { value: newValue, name } });
    onValueChange?.(newValue);
  };

  return (
    <Root
      defaultValue={defaultValue}
      value={value}
      onValueChange={handleValueChange}
      onOpenChange={isOpen => {
        if (!isOpen) return;
        if (!triggerRef.current) return;

        const { width } = triggerRef.current.getBoundingClientRect();
        setTriggerWidth(width);
      }}
      {...rest}
    >
      <Trigger
        className={classNames.trigger}
        data-value={value ?? defaultValue}
        aria-readonly={readOnly}
        ref={triggerRef}
      >
        <Value placeholder={placeholder} />
        <Icon className={styles.icon}>
          <Arrow />
        </Icon>
      </Trigger>

      <Portal>
        <Content
          className={classNames.content}
          position="popper"
          style={{ width: triggerWidthRem }}
        >
          <Viewport className={styles.viewport}>{children}</Viewport>
        </Content>
      </Portal>
    </Root>
  );
};
