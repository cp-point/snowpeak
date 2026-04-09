import { useState } from 'react';
import {
  autoUpdate,
  flip,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
} from '@floating-ui/react';

export interface UseTooltipOptions {
  /**
   * 호버 기능을 활성화합니다.
   * @default false
   */
  enableHover?: boolean;
}

export const useTooltip = ({ enableHover = false }: UseTooltipOptions = {}) => {
  const [isOpen, setIsOpen] = useState(false);

  const { refs, floatingStyles, context, placement } = useFloating({
    placement: 'bottom',
    open: isOpen,
    onOpenChange: setIsOpen,
    middleware: [offset(6), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(context);
  const hover = useHover(context, {
    enabled: enableHover,
  });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    hover,
    focus,
    dismiss,
    role,
  ]);

  return {
    triggerProps: {
      ref: refs.setReference,
      ...getReferenceProps(),
    },
    tooltipProps: {
      ref: refs.setFloating,
      style: floatingStyles,
      ...getFloatingProps(),
      'data-floating-placement': placement,
    },
    isOpen,
    setIsOpen,
  };
};
