import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '@clevrook/web';

const options = [
  { value: 'beach', label: 'Beach' },
  { value: 'mountain', label: 'Mountain' },
  { value: 'city', label: 'City' },
  { value: 'adventure', label: 'Adventure' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: { options, placeholder: 'Select trip type', fullWidth: true },
};

export const WithValue: Story = {
  args: { options, defaultValue: 'mountain', fullWidth: true },
};

export const Error: Story = {
  args: { options, error: true, fullWidth: true },
};

export const Disabled: Story = {
  args: { options, disabled: true, fullWidth: true },
};
