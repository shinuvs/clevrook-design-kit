import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from '@clevrook/native';

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: { label: 'Enable notifications' },
};

export const Checked: Story = {
  args: { label: 'Dark mode', checked: true },
};

export const Disabled: Story = {
  args: { label: 'Disabled switch', disabled: true },
};
