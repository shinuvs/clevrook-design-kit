import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@clevrook/web';

const variants = [
  'display-lg',
  'display-md',
  'display-sm',
  'heading-lg',
  'heading-md',
  'heading-sm',
  'body-lg',
  'body-md',
  'body-sm',
  'label-md',
  'label-sm',
  'caption-md',
] as const;

function TypographyDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {variants.map((variant) => (
        <Text key={variant} variant={variant}>
          {variant} — The quick brown fox jumps over the lazy dog
        </Text>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Tokens/Typography',
  component: TypographyDemo,
};

export default meta;
type Story = StoryObj<typeof TypographyDemo>;

export const TypeScale: Story = {};
