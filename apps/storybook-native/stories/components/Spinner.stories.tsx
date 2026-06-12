import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Spinner } from '@clevrook/native';
import { Row } from '../helpers';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    color: { control: 'select', options: ['primary', 'secondary', 'inverse'] },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { size: 'md', color: 'primary' },
};

export const Sizes: Story = {
  render: () => (
    <Row gap={24}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Row>
  ),
};

export const OnDarkBackground: Story = {
  render: () => (
    <View
      style={{
        backgroundColor: '#1B4332',
        padding: 24,
        borderRadius: 12,
        alignSelf: 'flex-start',
      }}
    >
      <Spinner color="inverse" />
    </View>
  ),
};
