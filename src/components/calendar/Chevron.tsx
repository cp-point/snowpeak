import { Arrow } from '@/components/icons';

import type { ChevronProps } from 'react-day-picker';

export const Chevron = ({ orientation }: ChevronProps) => {
  return <Arrow direction={orientation} />;
};
