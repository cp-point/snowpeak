import clsx from 'clsx';

import { Button } from '@/components/buttons/button';

import styles from './ServiceRequestFooter.module.scss';

import type { ComponentPropsWithRef } from 'react';
import type { UseButtonStyleProps } from '@/components/buttons/button/useButtonStyle';

export interface ServiceRequestFooterButtonProps
  extends Omit<ComponentPropsWithRef<'button'>, 'color'>,
    UseButtonStyleProps {
  isDisabled?: boolean;
}

export const ServiceRequestFooterButton = ({
  className,
  ...rest
}: ServiceRequestFooterButtonProps) => {
  const classNames = clsx(styles.cta, className);

  return (
    <Button type="submit" size="large" className={classNames} {...rest}>
      접수하기
    </Button>
  );
};
