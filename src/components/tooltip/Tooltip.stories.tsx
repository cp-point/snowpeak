import { Tooltip } from '.';

import { TooltipDescription } from './TooltipDescription.ui';
import { TooltipTitle } from './TooltipTitle.ui';
import { useTooltip } from './useTooltip';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const { triggerProps, tooltipProps, isOpen } = useTooltip();

    return (
      <>
        <button type="button" {...triggerProps}>
          Click
        </button>
        {isOpen && (
          <Tooltip
            {...tooltipProps}
            style={{ maxWidth: '20rem', ...tooltipProps.style }}
          >
            <TooltipTitle>Title</TooltipTitle>
            <TooltipDescription>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </TooltipDescription>
          </Tooltip>
        )}
      </>
    );
  },
};

export const ClickTrigger: Story = {
  render: () => {
    const { triggerProps, tooltipProps, isOpen } = useTooltip();

    return (
      <>
        <button type="button" {...triggerProps}>
          Click
        </button>
        {isOpen && (
          <Tooltip
            {...tooltipProps}
            style={{ maxWidth: '20rem', ...tooltipProps.style }}
          >
            <TooltipTitle>클릭 툴팁</TooltipTitle>
            <TooltipDescription>
              이 툴팁은 클릭으로 열고 닫을 수 있습니다.
            </TooltipDescription>
          </Tooltip>
        )}
      </>
    );
  },
};

export const HoverTrigger: Story = {
  render: () => {
    const { triggerProps, tooltipProps, isOpen } = useTooltip({
      enableHover: true,
    });

    return (
      <>
        <button type="button" {...triggerProps}>
          Hover
        </button>
        {isOpen && (
          <Tooltip
            {...tooltipProps}
            style={{ maxWidth: '20rem', ...tooltipProps.style }}
          >
            <TooltipTitle>호버 툴팁</TooltipTitle>
            <TooltipDescription>
              이 툴팁은 마우스를 올리면 열리고 벗어나면 닫힙니다.
            </TooltipDescription>
          </Tooltip>
        )}
      </>
    );
  },
};
