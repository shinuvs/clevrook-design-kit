import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@clevrook/web';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: { children: 'Body text with primary color', variant: 'body-md', color: 'primary' },
};

export const Heading: Story = {
  args: { children: 'Heading Large', variant: 'heading-lg', color: 'primary' },
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Text color="primary">Primary text</Text>
      <Text color="secondary">Secondary text</Text>
      <Text color="tertiary">Tertiary text</Text>
      <Text color="link">Link text</Text>
      <Text color="success">Success text</Text>
      <Text color="warning">Warning text</Text>
      <Text color="error">Error text</Text>
      <Text color="info">Info text</Text>
    </div>
  ),
};
