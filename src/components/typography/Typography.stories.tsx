import { Heading } from './heading';
import { List } from './list';
import { ListItem } from './list/ListItem.ui';
import { Paragraph } from './paragraph';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Typography',
  component: Heading,
  tags: ['autodocs'],
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const TypographyHeading = {
  render: () => {
    return (
      <>
        <Heading size={1}>Heading1</Heading>
        <Heading size={2}>Heading2</Heading>
        <Heading size={3}>Heading3</Heading>
        <Heading size={4}>Heading4</Heading>
        <Heading size={5}>Heading5</Heading>
        <Heading size={6}>Heading6</Heading>
      </>
    );
  },
} satisfies Story;

export const TypographyParagraph = {
  render: () => {
    return (
      <>
        <Paragraph size={1}>Heading1</Paragraph>
        <Paragraph size={2}>Heading2</Paragraph>
        <Paragraph size={3}>Heading3</Paragraph>
        <Paragraph size={4}>Heading4</Paragraph>
        <Paragraph size={5}>Heading5</Paragraph>
        <Paragraph size={6}>Heading6</Paragraph>
      </>
    );
  },
} satisfies Story;

export const TypographyList = {
  render: () => {
    return (
      <>
        <h2>ul</h2>
        <List>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List size={2}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List size={3}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List size={4}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List size={5}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List size={6}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <h2>ol</h2>
        <List as="ol">
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" size={2}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" size={3}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" size={4}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" size={5}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" size={6}>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <h2>Hyphen</h2>
        <List as="ol" type="hyphen">
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="hyphen" size={2}>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="hyphen" size={3}>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="hyphen" size={4}>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="hyphen" size={5}>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="hyphen" size={6}>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <h2>Number</h2>
        <List as="ol" type="number">
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="number" size={2}>
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="number" size={3}>
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="number" size={4}>
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="number" size={5}>
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
        <List as="ol" type="number" size={6}>
          <ListItem>
            1. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            2. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            3. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            4. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            5. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            6. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            7. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            8. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            9. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            10. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
          <ListItem>
            11. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem
            expedita tempora, laborum minima exercitationem officia tempore
            delectus quos! Expedita labore dignissimos excepturi doloremque nemo
            repudiandae! Excepturi laboriosam sed illo modi.
          </ListItem>
        </List>
      </>
    );
  },
} satisfies Story;
