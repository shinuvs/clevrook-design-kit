import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Divider, Text } from '@clevrook/native';
import { Column } from '../helpers';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <Column>
      <Text>Section one</Text>
      <Divider />
      <Text>Section two</Text>
    </Column>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <Column>
      <Text>Upcoming trips</Text>
      <Divider label="Past trips" />
      <Text color="secondary">No past trips yet</Text>
    </Column>
  ),
};

export const Vertical: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', height: 48, alignItems: 'center' }}>
      <Text>Explore</Text>
      <Divider orientation="vertical" />
      <Text>Trips</Text>
      <Divider orientation="vertical" />
      <Text>Profile</Text>
    </View>
  ),
};
