import type { Meta, StoryObj } from '@storybook/react';
import { Button, ToastProvider, useToast } from '@clevrook/native';
import { Row } from '../helpers';

function ToastDemo() {
  const { showToast } = useToast();

  return (
    <Row>
      <Button
        variant="primary"
        onPress={() => showToast({ message: 'Trip saved successfully!', variant: 'success' })}
      >
        Success toast
      </Button>
      <Button
        variant="outline"
        onPress={() => showToast({ message: 'Weather advisory in effect.', variant: 'warning' })}
      >
        Warning toast
      </Button>
      <Button
        variant="danger"
        onPress={() => showToast({ message: 'Payment failed. Try again.', variant: 'error' })}
      >
        Error toast
      </Button>
      <Button
        variant="ghost"
        onPress={() => showToast({ message: 'New destinations available.', variant: 'info' })}
      >
        Info toast
      </Button>
    </Row>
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
