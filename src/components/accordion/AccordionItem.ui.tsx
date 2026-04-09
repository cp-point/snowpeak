import { Item } from '@radix-ui/react-accordion';
import clsx from 'clsx';

import styles from './Accordion.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type AccordionItemProps = ComponentPropsWithRef<typeof Item>;

export const AccordionItem = ({
  className,
  children,
  ...rest
}: AccordionItemProps) => {
  const classNames = clsx(styles.item, className);

  return (
    <Item className={classNames} {...rest}>
      {children}
    </Item>
  );
};
