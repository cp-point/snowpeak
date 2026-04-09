import {
  AccountIcon,
  AnswerIcon,
  Arrow,
  BackIcon,
  CafeIcon,
  CartIcon,
  ChevronDownIcon,
  CircleBlogIcon,
  CircleFacebookIcon,
  CircleInstagramIcon,
  CircleWarningIcon,
  CircleYoutubeIcon,
  CloseIcon,
  CreditCardIcon,
  DimDiningIcon,
  DiningIcon,
  DoubleArrow,
  DownloadIcon,
  EqualsIcon,
  FacebookBgCircleIcon,
  HexagonCheckIcon,
  HexagonIcon,
  InfoCircleIcon,
  KakaoBgCircleIcon,
  LinkArrow,
  LocationIcon,
  Logo,
  LongArrow,
  MapIcon,
  MapMarkerIcon,
  MenuIcon,
  MinusIcon,
  NextArrowIcon,
  PadlockIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  PlusIcon,
  PointIcon,
  PrevArrowIcon,
  QestionCircleIcon,
  SearchCancelIcon,
  SearchIcon,
  ShareIcon,
  SwipeIndicator,
  SwiperArrowIcon,
  TellIcon,
  TimeIcon,
  TooltipIcon,
  UpScrollButtonIcon,
  UrlBgCircleIcon,
  WarningCircleIcon,
  WishIcon,
  XIcon,
} from '.';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Icon/Icons',
  component: LongArrow,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LongArrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <>
      <Arrow size="3rem" />
      <DoubleArrow size="3rem" />
      <ChevronDownIcon size="3rem" />
      <XIcon size="3rem" />
      <SearchIcon size="3rem" />
      <SearchCancelIcon size="3rem" />
      <CartIcon size="3rem" />
      <LinkArrow size="3rem" />
      <PrevArrowIcon size="3rem" />
      <NextArrowIcon size="3rem" />
      <CircleBlogIcon size="3rem" />
      <CircleInstagramIcon size="3rem" />
      <CircleFacebookIcon size="3rem" />
      <CircleYoutubeIcon size="3rem" />
      <CloseIcon size="3rem" />
      <MenuIcon size="3rem" />
      <WishIcon size="3rem" />
      <PlusIcon size="3rem" />
      <MinusIcon size="3rem" />
      <EqualsIcon size="3rem" />
      <WarningCircleIcon size="3rem" />
      <PlayIcon size="3rem" />
      <PauseIcon size="3rem" />
      <ShareIcon size="3rem" />
      <CircleWarningIcon size="3rem" />
      <InfoCircleIcon size="3rem" />
      <HexagonIcon size="3rem" />
      <HexagonCheckIcon size="3rem" />
      <KakaoBgCircleIcon size="3rem" />
      <FacebookBgCircleIcon size="3rem" />
      <UrlBgCircleIcon size="3rem" />
      <DownloadIcon size="3rem" />
      <AnswerIcon size="3rem" />
      <BackIcon size="3rem" />
      <TooltipIcon size="3rem" />
      <CreditCardIcon size="3rem" />
      <AccountIcon size="3rem" />
      <PointIcon size="3rem" />
      <SwipeIndicator size="3rem" />
      <LocationIcon size="3rem" />
      <MapMarkerIcon size="3rem" />
      <TimeIcon size="3rem" />
      <PhoneIcon size="3rem" />
      <CafeIcon size="3rem" />
      <DiningIcon size="3rem" />
      <TellIcon size="3rem" />
      <DimDiningIcon size="3rem" />
      <MapIcon size="3rem" />
      <PadlockIcon size="3rem" />
      <QestionCircleIcon size="3rem" />
      <br />
      <Logo size="10rem" />
      <br />
      <LongArrow size="6rem" />
      <br />
      <SwiperArrowIcon size="6rem" />
      <br />
      <UpScrollButtonIcon size="6rem" />
      <br />
    </>
  ),
};
