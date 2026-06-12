import type { Meta, StoryObj } from '@storybook/react';
import { FormField, TextInput, TextArea, Select } from '@clevrook/web';

const meta: Meta<typeof FormField> = {
  title: 'Components/FormField',
  component: FormField,
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const WithTextInput: Story = {
  render: () => (
    <FormField
      label="Email"
      htmlFor="email"
      required
      helperText="We'll never share your email."
    >
      <TextInput id="email" placeholder="you@example.com" fullWidth />
    </FormField>
  ),
};

export const WithError: Story = {
  render: () => (
    <FormField label="Password" htmlFor="password" required error="Password is required">
      <TextInput id="password" type="password" error fullWidth />
    </FormField>
  ),
};

export const WithTextArea: Story = {
  render: () => (
    <FormField label="Notes" htmlFor="notes" helperText="Optional trip notes">
      <TextArea id="notes" placeholder="Add details..." fullWidth />
    </FormField>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <FormField label="Destination" htmlFor="destination" required>
      <Select
        id="destination"
        fullWidth
        placeholder="Choose a country"
        options={[
          { value: 'jp', label: 'Japan' },
          { value: 'it', label: 'Italy' },
          { value: 'nz', label: 'New Zealand' },
        ]}
      />
    </FormField>
  ),
};
