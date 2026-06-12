import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from '@clevrook/native';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Bookings: Story = {
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>Destination</TableHeaderCell>
          <TableHeaderCell>Dates</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Travelers</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Kyoto, Japan</TableCell>
          <TableCell>Apr 12 – Apr 19</TableCell>
          <TableCell>
            <Badge variant="success">Confirmed</Badge>
          </TableCell>
          <TableCell>2</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Amalfi Coast, Italy</TableCell>
          <TableCell>Jun 3 – Jun 10</TableCell>
          <TableCell>
            <Badge variant="warning">Pending</Badge>
          </TableCell>
          <TableCell>4</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Reykjavik, Iceland</TableCell>
          <TableCell>Aug 1 – Aug 8</TableCell>
          <TableCell>
            <Badge variant="default">Draft</Badge>
          </TableCell>
          <TableCell>2</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
