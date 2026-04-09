import clsx from 'clsx';

import styles from './CampfieldContentHeader.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type CampfieldContentHeaderHeadingProps = ComponentPropsWithRef<'div'>;

export const CampfieldContentHeaderHeading = ({
  className,
  children,
  ...rest
}: CampfieldContentHeaderHeadingProps) => {
  const classNames = clsx(styles.heading, className);

  return (
    <div className={classNames} {...rest}>
      {children}
    </div>
  );
};
