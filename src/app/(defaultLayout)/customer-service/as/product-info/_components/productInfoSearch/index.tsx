'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { SearchCancelIcon, SearchIcon } from '@/components/icons';
import { TextField } from '@/components/inputs/textField';

import styles from './ProductInfoSearch.module.scss';

import type { ChangeEvent, KeyboardEvent } from 'react';
import type { TextFieldProps } from '@/components/inputs/textField';

export type ProductInfoSearchProps = TextFieldProps & {
  onSearch?: (value: TextFieldProps['value']) => void;
  onValueChange?: (value: TextFieldProps['value']) => void;
};

export const ProductInfoSearch = ({
  placeholder = '검색어를 입력하세요',
  block,
  className,
  value: externalValue,
  defaultValue,
  onChange,
  onValueChange,
  onSearch,
  ...rest
}: ProductInfoSearchProps) => {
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

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  useEffect(() => {
    if (isControlled && externalValue !== internalValue) {
      setInternalValue(externalValue);
    }
  }, [externalValue, isControlled, internalValue]);

  const classNames = {
    container: clsx(
      styles['search-input'],
      {
        [styles.block]: block,
      },
      className,
    ),
    textField: clsx(styles['text-field']),
  };

  return (
    <div className={classNames.container}>
      <TextField
        type="text"
        placeholder={placeholder}
        className={classNames.textField}
        block={block}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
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
        type="button"
        aria-label="검색"
        className={styles['search-button']}
        onClick={handleSearch}
      >
        <SearchIcon />
      </button>
    </div>
  );
};
