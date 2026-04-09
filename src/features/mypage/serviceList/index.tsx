import clsx from 'clsx';

import styles from './ServiceList.module.scss';
import { ServiceListItem } from './ServiceListItem.ui';

import type { ComponentPropsWithRef } from 'react';
import type { Service } from './ServiceListItem.ui';

interface ServiceListProps extends ComponentPropsWithRef<'ul'> {
  data?: Service[] | undefined;
}

export const ServiceList = ({ data, className, ...rest }: ServiceListProps) => {
  const classNames = clsx(styles['field-list'], className);

  return (
    <ul className={classNames} {...rest}>
      {data?.map((item, index) => (
        <ServiceListItem item={item} index={index} key={item.id ?? index} />
      ))}
    </ul>
  );
};
