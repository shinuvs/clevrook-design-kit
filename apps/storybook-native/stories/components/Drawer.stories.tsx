import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Drawer, Select, Text } from '@clevrook/native';
import { Column } from '../helpers';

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
        <Button onPress={() => setOpen(true)}>Open filters</Button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Trip filters" position="right">
          <Column gap={16}>
            <Text variant="label-md">Trip type</Text>
            <Select
              fullWidth
              options={[
                { value: 'beach', label: 'Beach' },
                { value: 'mountain', label: 'Mountain' },
                { value: 'city', label: 'City' },
              ]}
            />
            <Button variant="primary" fullWidth onPress={() => setOpen(false)}>
              Apply filters
            </Button>
          </Column>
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
        <Button variant="outline" onPress={() => setOpen(true)}>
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
