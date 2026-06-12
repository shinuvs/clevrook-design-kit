import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '@clevrook/web';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Initials: Story = {
  args: { name: 'Min Voyage', size: 'md' },
};

export const Image: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=12',
    alt: 'Traveler avatar',
    size: 'lg',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Avatar name="MV" size="sm" />
      <Avatar name="MV" size="md" />
      <Avatar name="MV" size="lg" />
      <Avatar name="MV" size="xl" />
    </div>
  ),
};
