import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Modal, Text } from '@clevrook/web';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm booking"
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Confirm
              </Button>
            </>
          }
        >
          <Text color="secondary">
            You're about to book a 7-day trip to Kyoto. This action cannot be undone.
          </Text>
        </Modal>
      </>
    );
  },
};
