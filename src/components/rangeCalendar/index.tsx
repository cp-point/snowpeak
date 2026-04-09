import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import { ko } from 'react-day-picker/locale';

import styles from './RangeCalendar.module.scss';

import type { RefObject } from 'react';
import type { ClassNames, PropsRange } from 'react-day-picker';

export interface RangeCalendarProps extends Omit<PropsRange, 'mode'> {
  mode?: 'range';
  ref?: RefObject<HTMLDivElement | null>;
}

const rangeCalendarClassNames: Partial<ClassNames> = {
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

export const RangeCalendar = ({
  mode = 'range',
  ref,
  ...restProps
}: RangeCalendarProps) => {
  return (
    <div ref={ref}>
      <DayPicker
        mode={mode}
        hideNavigation
        numberOfMonths={2}
        locale={ko}
        classNames={rangeCalendarClassNames}
        formatters={{
          formatCaption: (date, options) => format(date, 'yyyy LLLL', options),
        }}
        {...restProps}
      />
    </div>
  );
};
