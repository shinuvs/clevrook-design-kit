import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@clevrook/native';
import { Column } from '../helpers';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const TextLines: Story = {
  render: () => (
    <Column gap={8} style={{ width: 280 }}>
      <Skeleton variant="text" size="lg" width="60%" />
      <Skeleton variant="text" size="md" />
      <Skeleton variant="text" size="md" width="80%" />
    </Column>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <Column gap={12} style={{ width: 320 }}>
      <Skeleton variant="rectangular" height={160} />
      <Skeleton variant="text" size="md" width="70%" />
      <Skeleton variant="text" size="sm" width="50%" />
    </Column>
  ),
};

export const AvatarPlaceholder: Story = {
  args: { variant: 'circular', size: 'lg' },
};
