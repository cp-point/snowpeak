import { ImageBannerSlider } from '.';

import { CategoryExhibitionBanner } from '@/components/banners/categoryExhibitionBanner';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Sliders/ImageBannerSlider',
  component: ImageBannerSlider,
  tags: ['autodocs'],
} satisfies Meta<typeof ImageBannerSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  args: {
    slides: [
      {
        id: '1',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너1',
      },
      {
        id: '2',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너2',
      },
      {
        id: '3',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너3',
      },
    ],
    slideComponent: CategoryExhibitionBanner,
  },
} satisfies Story;

export const Controls = {
  args: {
    slides: [
      {
        id: '1',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너1',
      },
      {
        id: '2',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너2',
      },
      {
        id: '3',
        src: '/@dummy/img/category-exhibition-banner.jpg',
        alt: '배너3',
      },
    ],
    slideComponent: CategoryExhibitionBanner,
  },
  render: args => {
    return (
      <>
        <h2>Pagination</h2>
        <ImageBannerSlider {...args} />
        <h2>Pagination + Play</h2>
        <ImageBannerSlider {...args} play />
        <h2>Progress</h2>
        <ImageBannerSlider {...args} pagination={false} progress />
        <h2>Not Use</h2>
        <ImageBannerSlider {...args} pagination={false} />
      </>
    );
  },
} satisfies Story;
