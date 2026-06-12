import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from '@clevrook/web';

const meta: Meta<typeof TextInput> = {
  title: 'Components/TextInput',
  component: TextInput,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
  args: { placeholder: 'Enter text...' },
};

export const Error: Story = {
  args: { placeholder: 'Invalid input', error: true },
};

export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true },
};
