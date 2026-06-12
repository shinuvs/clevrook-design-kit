import type { Meta, StoryObj } from '@storybook/react';
import { Button, Menu, MenuItem } from '@clevrook/web';

const meta: Meta<typeof Menu> = {
  title: 'Components/Menu',
  component: Menu,
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  render: () => (
    <Menu trigger={<Button variant="outline">Actions</Button>}>
      <MenuItem onClick={() => undefined}>Edit trip</MenuItem>
      <MenuItem onClick={() => undefined}>Share</MenuItem>
      <MenuItem onClick={() => undefined} danger>
        Delete
      </MenuItem>
    </Menu>
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <Menu trigger={<Button variant="ghost">Options</Button>} align="right">
      <MenuItem onClick={() => undefined}>View details</MenuItem>
      <MenuItem disabled>Archive (unavailable)</MenuItem>
    </Menu>
  ),
};
