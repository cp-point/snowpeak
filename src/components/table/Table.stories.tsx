import { Table } from '.';

import { TableCaption } from './TableCaption.ui';
import { TableRoot } from './TableRoot.ui';
import { TableTbody } from './TableTbody.ui';
import { TableTd } from './TableTd.ui';
import { TableTh } from './TableTh.ui';
import { TableThead } from './TableThead.ui';
import { TableTr } from './TableTr.ui';

import type { Meta, StoryObj } from '@storybook/react';

const meta = {
  title: 'Tables/Table',
  component: Table,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {
  render: () => {
    return (
      <Table>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableThead>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTh>Title 2</TableTh>
              <TableTh>Title 3</TableTh>
            </TableTr>
          </TableThead>
          <TableTbody>
            <TableTr>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
              <TableTd>Data 3</TableTd>
            </TableTr>
            <TableTr>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
              <TableTd>Data 3</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const Horizontal = {
  render: () => {
    return (
      <Table>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableTbody>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const Small = {
  args: {
    size: 'small',
  },
  render: args => {
    return (
      <Table {...args}>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableTbody>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const Large = {
  args: {
    size: 'large',
  },
  render: args => {
    return (
      <Table {...args}>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableTbody>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd>Data 1</TableTd>
              <TableTd>Data 2</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const Background = {
  args: {
    variant: 'background',
  },
  render: args => {
    return (
      <>
        <Table {...args}>
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableThead>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTh>Title 2</TableTh>
                <TableTh>Title 3</TableTh>
              </TableTr>
            </TableThead>
            <TableTbody>
              <TableTr>
                <TableTd>Title 1</TableTd>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
              <TableTr>
                <TableTd>Title 1</TableTd>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
              <TableTr>
                <TableTd>Title 1</TableTd>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
        <br />
        <Table {...args}>
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableTbody>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
      </>
    );
  },
} satisfies Story;

export const CellVerticalAlign = {
  render: () => {
    return (
      <Table>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableTbody>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTd verticalAlign="top">Data 1</TableTd>
              <TableTd verticalAlign="middle">Data 2</TableTd>
              <TableTd verticalAlign="bottom">Data 3</TableTd>
              <TableTd>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam exercitationem ipsum dolores, odio nam cum libero
                aspernatur accusantium, ipsam deleniti doloremque veniam. Lorem
                ipsum dolor sit amet consectetur adipisicing elit. Quisquam
                exercitationem ipsum dolores, odio nam cum libero aspernatur
                accusantium, ipsam deleniti doloremque veniam. Fugiat veniam quo
                in odio, quaerat quam amet. Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Quisquam exercitationem ipsum
                dolores, odio nam cum libero aspernatur accusantium, ipsam
                deleniti doloremque veniam. Fugiat veniam quo in odio, quaerat
                quam amet.
              </TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const CellTextAlign = {
  render: () => {
    return (
      <Table>
        <TableRoot>
          <TableCaption>Table Caption</TableCaption>
          <TableThead>
            <TableTr>
              <TableTh>Title 1</TableTh>
              <TableTh>Title 2</TableTh>
              <TableTh>Title 3</TableTh>
            </TableTr>
          </TableThead>
          <TableTbody>
            <TableTr>
              <TableTd textAlign="left">Data 1</TableTd>
              <TableTd textAlign="left">Data 2</TableTd>
              <TableTd textAlign="left">Data 3</TableTd>
            </TableTr>
            <TableTr>
              <TableTd textAlign="center">Data 1</TableTd>
              <TableTd textAlign="center">Data 2</TableTd>
              <TableTd textAlign="center">Data 3</TableTd>
            </TableTr>
            <TableTr>
              <TableTd textAlign="right">Data 1</TableTd>
              <TableTd textAlign="right">Data 2</TableTd>
              <TableTd textAlign="right">Data 3</TableTd>
            </TableTr>
          </TableTbody>
        </TableRoot>
      </Table>
    );
  },
} satisfies Story;

export const NestedTable = {
  render: () => {
    return (
      <>
        <Table>
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableThead>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTh>Title 2</TableTh>
                <TableTh>Title 3</TableTh>
              </TableTr>
            </TableThead>
            <TableTbody>
              <TableTr>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
                <TableTd>
                  <Table>
                    <TableRoot>
                      <TableCaption>Table Caption</TableCaption>
                      <TableThead>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTh>Title 2</TableTh>
                          <TableTh>Title 3</TableTh>
                        </TableTr>
                      </TableThead>
                      <TableTbody>
                        <TableTr>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                          <TableTd>Data 3</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                          <TableTd>Data 3</TableTd>
                        </TableTr>
                      </TableTbody>
                    </TableRoot>
                  </Table>
                </TableTd>
              </TableTr>
              <TableTr>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
                <TableTd>
                  <Table>
                    <TableRoot>
                      <TableCaption>Table Caption</TableCaption>
                      <TableTbody>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                      </TableTbody>
                    </TableRoot>
                  </Table>
                </TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
        <Table>
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableTbody>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTd>Data 1</TableTd>
                <TableTd>
                  <Table>
                    <TableRoot>
                      <TableThead>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTh>Title 2</TableTh>
                          <TableTh>Title 3</TableTh>
                        </TableTr>
                      </TableThead>
                      <TableTbody>
                        <TableTr>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                          <TableTd>Data 3</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                          <TableTd>Data 3</TableTd>
                        </TableTr>
                      </TableTbody>
                    </TableRoot>
                  </Table>
                </TableTd>
              </TableTr>
              <TableTr>
                <TableTh>Title 1</TableTh>
                <TableTd>Data 1</TableTd>
                <TableTd>
                  <Table>
                    <TableRoot>
                      <TableCaption>Table Caption</TableCaption>
                      <TableTbody>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                        <TableTr>
                          <TableTh>Title 1</TableTh>
                          <TableTd>Data 1</TableTd>
                          <TableTd>Data 2</TableTd>
                        </TableTr>
                      </TableTbody>
                    </TableRoot>
                  </Table>
                </TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
      </>
    );
  },
} satisfies Story;

export const Scrollable = {
  render: () => {
    return (
      <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <h2>Width + Fixed</h2>
        <Table layout="fixed">
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableThead>
              <TableTr>
                <TableTh width="100rem">Title 1</TableTh>
                <TableTh width="10rem">Title 2</TableTh>
                <TableTh width="10rem">Title 3</TableTh>
              </TableTr>
            </TableThead>
            <TableTbody>
              <TableTr>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
                <TableTd>Data 3</TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
        <h2>MinWidth</h2>
        <Table>
          <TableRoot>
            <TableCaption>Table Caption</TableCaption>
            <TableThead>
              <TableTr>
                <TableTh minWidth="90rem">Title 1</TableTh>
                <TableTh>Title 2</TableTh>
                <TableTh>Title 3</TableTh>
              </TableTr>
            </TableThead>
            <TableTbody>
              <TableTr>
                <TableTd>Data 1</TableTd>
                <TableTd>Data 2</TableTd>
                <TableTd>Data 3</TableTd>
              </TableTr>
            </TableTbody>
          </TableRoot>
        </Table>
      </div>
    );
  },
} satisfies Story;
