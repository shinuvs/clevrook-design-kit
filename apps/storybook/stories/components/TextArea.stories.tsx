import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from '@clevrook/web';

const meta: Meta<typeof TextArea> = {
  title: 'Components/TextArea',
  component: TextArea,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  args: { placeholder: 'Write your message...', fullWidth: true },
};

export const Error: Story = {
  args: { placeholder: 'Required field', error: true, fullWidth: true },
};

export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true, fullWidth: true },
};
