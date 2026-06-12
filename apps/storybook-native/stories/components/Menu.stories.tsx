import type { Meta, StoryObj } from '@storybook/react';
import { Button, Menu, MenuItem } from '@clevrook/native';

const meta: Meta<typeof Menu> = {
  title: 'Components/Menu',
  component: Menu,
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  render: () => (
    <Menu trigger={<Button variant="outline">Actions</Button>}>
      <MenuItem onPress={() => undefined}>Edit trip</MenuItem>
      <MenuItem onPress={() => undefined}>Share</MenuItem>
      <MenuItem onPress={() => undefined} danger>
        Delete
      </MenuItem>
    </Menu>
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <Menu trigger={<Button variant="ghost">Options</Button>} align="right">
      <MenuItem onPress={() => undefined}>View details</MenuItem>
      <MenuItem disabled>Archive (unavailable)</MenuItem>
    </Menu>
  ),
};
