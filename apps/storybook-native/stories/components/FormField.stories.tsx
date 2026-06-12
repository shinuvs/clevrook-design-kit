import type { Meta, StoryObj } from '@storybook/react';
import { FormField, TextInput, TextArea, Select } from '@clevrook/native';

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
      nativeID="email"
      required
      helperText="We'll never share your email."
    >
      <TextInput nativeID="email" placeholder="you@example.com" fullWidth />
    </FormField>
  ),
};

export const WithError: Story = {
  render: () => (
    <FormField label="Password" nativeID="password" required error="Password is required">
      <TextInput nativeID="password" secureTextEntry error fullWidth />
    </FormField>
  ),
};

export const WithTextArea: Story = {
  render: () => (
    <FormField label="Notes" nativeID="notes" helperText="Optional trip notes">
      <TextArea nativeID="notes" placeholder="Add details..." fullWidth />
    </FormField>
  ),
};

export const WithSelect: Story = {
  render: () => (
    <FormField label="Destination" nativeID="destination" required>
      <Select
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
