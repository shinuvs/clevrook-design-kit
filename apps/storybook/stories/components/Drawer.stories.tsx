import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Drawer, Select, Text } from '@clevrook/web';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const RightDrawer: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open filters</Button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Trip filters" position="right">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Text variant="label-md">Trip type</Text>
            <Select
              fullWidth
              options={[
                { value: 'beach', label: 'Beach' },
                { value: 'mountain', label: 'Mountain' },
                { value: 'city', label: 'City' },
              ]}
            />
            <Button variant="primary" fullWidth onClick={() => setOpen(false)}>
              Apply filters
            </Button>
          </div>
        </Drawer>
      </>
    );
  },
};

export const BottomSheet: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open bottom sheet
        </Button>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Quick actions"
          position="bottom"
          size="sm"
        >
          <Text color="secondary">Share, save, or edit this trip.</Text>
        </Drawer>
      </>
    );
  },
};
