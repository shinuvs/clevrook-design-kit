import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@clevrook/web';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const TextLines: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 280 }}>
      <Skeleton variant="text" size="lg" width="60%" />
      <Skeleton variant="text" size="md" />
      <Skeleton variant="text" size="md" width="80%" />
    </div>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Skeleton variant="rectangular" height={160} />
      <Skeleton variant="text" size="md" width="70%" />
      <Skeleton variant="text" size="sm" width="50%" />
    </div>
  ),
};

export const AvatarPlaceholder: Story = {
  args: { variant: 'circular', size: 'lg' },
};
