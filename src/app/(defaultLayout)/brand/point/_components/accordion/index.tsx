import { useMemo } from 'react';
import { Root } from '@radix-ui/react-accordion';
import clsx from 'clsx';

import styles from './Accordion.module.scss';

import type {
  AccordionMultipleProps,
  AccordionSingleProps,
} from '@radix-ui/react-accordion';
import type { ComponentProps } from 'react';

export const Accordion = ({
  type,
  className,
  children,
  ...rest
}: ComponentProps<typeof Root>) => {
  const mergedProps = useMemo(() => {
    const props = {
      type,
      className,
      ...rest,
    };

    if (type === 'single') {
      return Object.assign(
        { collapsible: true },
        props,
      ) as AccordionSingleProps;
    }
    return props as AccordionMultipleProps;
  }, [type, className, rest]);

  return (
    <Root {...mergedProps} className={clsx(styles.accordion, className)}>
      {children}
    </Root>
  );
};
