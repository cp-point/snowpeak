import { TableList } from '.';

import { TableListBody } from './TableListBody.ui';
import { TableListCell } from './TableListCell.ui';
import { TableListHeader } from './TableListHeader.ui';
import { TableListRow } from './TableListRow.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof TableList> = {
  title: 'Components/TableList',
  component: TableList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    columns: 'repeat(auto-fit, minmax(0, 1fr))',
  },
};

export default meta;
type Story = StoryObj<typeof TableList>;

export const Default: Story = {
  render: args => (
    <TableList {...args}>
      <TableListHeader>
        <TableListRow>
          <TableListCell>이름</TableListCell>
          <TableListCell>나이</TableListCell>
          <TableListCell>이메일</TableListCell>
          <TableListCell>상태</TableListCell>
        </TableListRow>
      </TableListHeader>
      <TableListBody>
        <TableListRow>
          <TableListCell>홍길동</TableListCell>
          <TableListCell>30</TableListCell>
          <TableListCell>hong@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
        <TableListRow>
          <TableListCell>김철수</TableListCell>
          <TableListCell>25</TableListCell>
          <TableListCell>kim@example.com</TableListCell>
          <TableListCell>비활성</TableListCell>
        </TableListRow>
        <TableListRow>
          <TableListCell>이영희</TableListCell>
          <TableListCell>28</TableListCell>
          <TableListCell>lee@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
        <TableListRow>
          <TableListCell>박민수</TableListCell>
          <TableListCell>35</TableListCell>
          <TableListCell>park@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
      </TableListBody>
    </TableList>
  ),
};

export const NoLine: Story = {
  render: args => (
    <TableList {...args}>
      <TableListHeader>
        <TableListRow line={false}>
          <TableListCell>이름</TableListCell>
          <TableListCell>나이</TableListCell>
          <TableListCell>이메일</TableListCell>
          <TableListCell>상태</TableListCell>
        </TableListRow>
      </TableListHeader>
      <TableListBody>
        <TableListRow line={false}>
          <TableListCell>홍길동</TableListCell>
          <TableListCell>30</TableListCell>
          <TableListCell>hong@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
        <TableListRow line={false}>
          <TableListCell>김철수</TableListCell>
          <TableListCell>25</TableListCell>
          <TableListCell>kim@example.com</TableListCell>
          <TableListCell>비활성</TableListCell>
        </TableListRow>
        <TableListRow line={false}>
          <TableListCell>이영희</TableListCell>
          <TableListCell>28</TableListCell>
          <TableListCell>lee@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
        <TableListRow line={false}>
          <TableListCell>박민수</TableListCell>
          <TableListCell>35</TableListCell>
          <TableListCell>park@example.com</TableListCell>
          <TableListCell>활성</TableListCell>
        </TableListRow>
      </TableListBody>
    </TableList>
  ),
};
