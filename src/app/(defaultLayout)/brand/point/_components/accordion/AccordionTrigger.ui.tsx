import { Header, Trigger } from '@radix-ui/react-accordion';
import clsx from 'clsx';

import styles from './Accordion.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AccordionTriggerProps = ComponentPropsWithRef<typeof Trigger>;

export const AccordionTrigger = ({
  className,
  children,
  ...rest
}: AccordionTriggerProps) => {
  const classNames = clsx(styles.trigger, className);

  return (
    <Header className={styles.header}>
      <Trigger className={classNames} {...rest}>
        <span className={styles.q}>Q</span>
        {children}
      </Trigger>
      <span className={styles.icon}>
        <span />
        <span />
      </span>
    </Header>
  );
};
