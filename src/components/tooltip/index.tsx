import { FloatingPortal } from '@floating-ui/react';
import clsx from 'clsx';

import styles from './Tooltip.module.scss';

import type { ComponentPropsWithRef } from 'react';

export type TooltipProps = ComponentPropsWithRef<'p'>;

export const Tooltip = ({ className, children, ...rest }: TooltipProps) => {
  const classNames = clsx(styles.tooltip, className);

  return (
    <FloatingPortal>
      <div className={classNames} role="tooltip" {...rest}>
        {children}
      </div>
    </FloatingPortal>
  );
};
