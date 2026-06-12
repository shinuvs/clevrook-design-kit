import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from '@clevrook/web';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  argTypes: {
    variant: { control: 'select', options: ['success', 'warning', 'error', 'info'] },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Trip update',
    children: 'Your itinerary has been saved as a draft.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Booking confirmed',
    children: 'Your reservation for Kyoto is confirmed.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Weather advisory',
    children: 'Rain is expected at your destination this weekend.',
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Payment failed',
    children: 'Please check your card details and try again.',
  },
};

export const Dismissible: Story = {
  args: {
    variant: 'info',
    children: 'This alert can be dismissed.',
    onClose: () => undefined,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Alert variant="success" title="Success">
        Operation completed successfully.
      </Alert>
      <Alert variant="warning" title="Warning">
        Please review before continuing.
      </Alert>
      <Alert variant="error" title="Error">
        Something went wrong.
      </Alert>
      <Alert variant="info" title="Info">
        Here is some helpful information.
      </Alert>
    </div>
  ),
};
