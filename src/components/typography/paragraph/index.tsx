import clsx from 'clsx';

import styles from './Paragraph.module.scss';

import type { ComponentPropsWithoutRef } from 'react';

export interface ParagraphProps extends ComponentPropsWithoutRef<'p'> {
  size?: 1 | 2 | 3 | 4 | 5 | 6;
}

export const Paragraph = ({
  size,
  className,
  children,
  ...rest
}: ParagraphProps) => {
  const classNames = clsx(
    styles.paragraph,
    {
      [styles[`is-size-${String(size)}`]]: size !== 1,
    },
    className,
  );

  return (
    <p className={classNames} {...rest}>
      {children}
    </p>
  );
};
