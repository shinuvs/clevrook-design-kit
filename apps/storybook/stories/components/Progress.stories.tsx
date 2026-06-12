import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@clevrook/web';

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: { value: 45, showLabel: true, label: 'Trip planning' },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 320 }}>
      <Progress value={75} variant="default" showLabel label="Itinerary" />
      <Progress value={100} variant="success" showLabel label="Booking" />
      <Progress value={40} variant="warning" showLabel label="Documents" />
      <Progress value={15} variant="error" showLabel label="Payment" />
    </div>
  ),
};
