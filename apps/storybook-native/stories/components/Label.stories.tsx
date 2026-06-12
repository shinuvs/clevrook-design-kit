import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '@clevrook/native';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: { children: 'Email address' },
};

export const Required: Story = {
  args: { children: 'Password', required: true },
};

export const Disabled: Story = {
  args: { children: 'Disabled field', disabled: true },
};
