import type { Meta, StoryObj } from '@storybook/react';
import { Button, EmptyState } from '@clevrook/native';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const NoTrips: Story = {
  render: () => (
    <EmptyState
      icon="MapPin"
      title="No trips yet"
      description="Start exploring destinations and save your first trip to see it here."
      action={
        <Button variant="primary" size="md">
          Explore destinations
        </Button>
      }
    />
  ),
};

export const NoResults: Story = {
  render: () => (
    <EmptyState
      icon="Search"
      title="No results found"
      description="Try adjusting your filters or search for a different destination."
      action={
        <Button variant="outline" size="sm">
          Clear filters
        </Button>
      }
    />
  ),
};
