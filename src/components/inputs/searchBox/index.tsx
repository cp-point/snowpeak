'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { SearchCancelIcon, SearchIcon } from '@/components/icons';
import { TextField } from '@/components/inputs/textField';

import styles from './SearchBox.module.scss';

import type { ChangeEvent } from 'react';
import type { TextFieldProps } from '@/components/inputs/textField';

export type SearchBoxProps = TextFieldProps & {
  onSearch?: (value: TextFieldProps['value']) => void;
  onValueChange?: (value: TextFieldProps['value']) => void;
};

export const SearchBox = ({
  placeholder = '검색어를 입력하세요',
  block,
  className,
  value: externalValue,
  defaultValue,
  onChange,
  onValueChange,
  onSearch,
  ...rest
}: SearchBoxProps) => {
  const ref = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const isControlled = externalValue !== undefined;
  const value = isControlled ? externalValue : internalValue;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalValue(e.target.value);
    }

    onChange?.(e);
    onValueChange?.(e.target.value);
  };

  const handleClear = () => {
    if (!isControlled) {
      setInternalValue('');
    }

    const syntheticEvent = {
      target: { value: '' },
      currentTarget: { value: '' },
    } as ChangeEvent<HTMLInputElement>;

    onChange?.(syntheticEvent);
    onValueChange?.('');
    ref.current?.focus();
  };

  const handleSearch = () => {
    onSearch?.(value);
  };

  useEffect(() => {
    if (isControlled && externalValue !== internalValue) {
      setInternalValue(externalValue);
    }
  }, [externalValue, isControlled, internalValue]);

  const classNames = {
    form: clsx(
      styles['search-box'],
      {
        [styles.block]: block,
      },
      className,
    ),
    textField: clsx(styles['text-field']),
  };

  return (
    <form
      className={classNames.form}
      onSubmit={event => {
        event.preventDefault();
      }}
    >
      <TextField
        type="text"
        placeholder={placeholder}
        className={classNames.textField}
        block={block}
        value={value}
        onChange={handleChange}
        ref={ref}
        {...rest}
      />
      {value && (
        <button
          type="button"
          aria-label="검색어 삭제"
          className={styles['cancel-button']}
          onClick={handleClear}
        >
          <SearchCancelIcon />
        </button>
      )}
      <button
        type="submit"
        aria-label="검색"
        className={styles['search-button']}
        onClick={handleSearch}
      >
        <SearchIcon />
      </button>
    </form>
  );
};
