import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '@clevrook/native';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: { label: 'Accept terms and conditions' },
};

export const Checked: Story = {
  args: { label: 'Subscribed', checked: true },
};

export const Disabled: Story = {
  args: { label: 'Disabled option', disabled: true },
};
