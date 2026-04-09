import { Content } from '@radix-ui/react-accordion';
import clsx from 'clsx';

import styles from './Accordion.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AccordionContentProps = ComponentPropsWithRef<typeof Content>;

export const AccordionContent = ({
  className,
  children,
  ...rest
}: AccordionContentProps) => {
  const classNames = clsx(styles.content, className);

  return (
    <Content className={classNames} {...rest}>
      <div className={styles.inner}>
        <span className={styles.a}>A</span>
        {children}
      </div>
    </Content>
  );
};
