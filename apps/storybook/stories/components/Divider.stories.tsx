import type { Meta, StoryObj } from '@storybook/react';
import { Divider, Text } from '@clevrook/web';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <div>
      <Text>Section one</Text>
      <Divider />
      <Text>Section two</Text>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div>
      <Text>Upcoming trips</Text>
      <Divider label="Past trips" />
      <Text color="secondary">No past trips yet</Text>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', height: 48, alignItems: 'center' }}>
      <Text>Explore</Text>
      <Divider orientation="vertical" />
      <Text>Trips</Text>
      <Divider orientation="vertical" />
      <Text>Profile</Text>
    </div>
  ),
};
