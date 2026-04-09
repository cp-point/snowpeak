import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { ko } from 'react-day-picker/locale';

import { Arrow, DoubleArrow } from '@/components/icons';

import styles from './Calendar.module.scss';
import { Chevron } from './Chevron';

import type { RefObject } from 'react';
import type {
  ClassNames,
  Mode,
  NavProps,
  PropsMulti,
  PropsRange,
  PropsSingle,
} from 'react-day-picker';

export type CalendarProps<T extends Mode> = T extends 'single'
  ? PropsSingle
  : T extends 'multiple'
    ? PropsMulti
    : PropsRange;

const calendarClassNames: Partial<ClassNames> = {
  root: styles.root,
  chevron: styles.chevron,
  day: styles.day,
  day_button: styles['day-button'],
  caption_label: styles['caption-label'],
  dropdowns: styles.dropdowns,
  dropdown: styles.dropdown,
  dropdown_root: styles['dropdown-root'],
  footer: styles.footer,
  month_grid: styles['month-grid'],
  month_caption: styles['month-caption'],
  months_dropdown: styles['months-dropdown'],
  month: styles.month,
  months: styles.months,
  button_next: styles['button-next'],
  button_previous: styles['button-previous'],
  week: styles.week,
  weeks: styles.weeks,
  weekday: styles.weekday,
  weekdays: styles.weekdays,
  week_number: styles['week-number'],
  week_number_header: styles['week-number-header'],
  years_dropdown: styles['years-dropdown'],
  nav: styles.nav,
  range_end: styles['range-end'],
  range_middle: styles['range-middle'],
  range_start: styles['range-start'],
  today: styles.today,
  selected: styles.selected,
  outside: styles.outside,
  disabled: styles.disabled,
  hidden: styles.hidden,
  focused: styles.focused,
};

export const Calendar = <E extends 'single'>({
  selected,
  onSelect,
  required,
  ref,
  ...restProps
}: CalendarProps<E> & { ref: RefObject<HTMLDivElement | null> }) => {
  const [month, setMonth] = useState<Date>(selected ?? new Date());

  const Nav = ({ onPreviousClick, onNextClick }: NavProps) => {
    const handlePrevYear = () => {
      const prevYear = new Date(month);

      prevYear.setFullYear(prevYear.getFullYear() - 1);
      setMonth(prevYear);
    };

    const handleNextYear = () => {
      const nextYear = new Date(month);

      nextYear.setFullYear(nextYear.getFullYear() + 1);
      setMonth(nextYear);
    };

    return (
      <>
        <div className={styles['left-nav']}>
          <button
            type="button"
            onClick={handlePrevYear}
            className={styles['previous-button']}
          >
            <DoubleArrow direction="left" />
          </button>
          <button
            type="button"
            onClick={onPreviousClick}
            className={styles['previous-button']}
          >
            <Arrow direction="left" />
          </button>
        </div>
        <div className={styles['right-nav']}>
          <button
            type="button"
            onClick={onNextClick}
            className={styles['next-button']}
          >
            <Arrow direction="right" />
          </button>
          <button
            type="button"
            onClick={handleNextYear}
            className={styles['next-button']}
          >
            <DoubleArrow direction="right" />
          </button>
        </div>
      </>
    );
  };

  return (
    <div ref={ref}>
      <DayPicker
        {...restProps}
        mode="single"
        required={required}
        selected={selected}
        onSelect={onSelect}
        month={month}
        onMonthChange={setMonth}
        showOutsideDays
        locale={ko}
        components={{
          Chevron,
          Nav,
        }}
        classNames={calendarClassNames}
      />
    </div>
  );
};
