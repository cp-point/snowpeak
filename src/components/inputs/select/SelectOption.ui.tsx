import { Item, ItemText } from '@radix-ui/react-select';

import styles from './Select.module.scss';

import type { SelectItemProps as RadixSelectItemProps } from '@radix-ui/react-select';

export type SelectOptionProps = RadixSelectItemProps;

export const SelectOption = ({ children, ...rest }: SelectOptionProps) => {
  return (
    <Item className={styles.item} {...rest}>
      <ItemText>{children}</ItemText>
    </Item>
  );
};
