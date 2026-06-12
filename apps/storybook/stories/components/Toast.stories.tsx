import type { Meta, StoryObj } from '@storybook/react';
import { Button, ToastProvider, useToast } from '@clevrook/web';

function ToastDemo() {
  const { showToast } = useToast();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button
        variant="primary"
        onClick={() => showToast({ message: 'Trip saved successfully!', variant: 'success' })}
      >
        Success toast
      </Button>
      <Button
        variant="outline"
        onClick={() => showToast({ message: 'Weather advisory in effect.', variant: 'warning' })}
      >
        Warning toast
      </Button>
      <Button
        variant="danger"
        onClick={() => showToast({ message: 'Payment failed. Try again.', variant: 'error' })}
      >
        Error toast
      </Button>
      <Button
        variant="ghost"
        onClick={() => showToast({ message: 'New destinations available.', variant: 'info' })}
      >
        Info toast
      </Button>
    </div>
  );
}

const meta: Meta = {
  title: 'Components/Toast',
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <ToastDemo />,
};
