import type { Meta, StoryObj } from '@storybook/react';
import { useTheme } from '@clevrook/theme';

function SpacingDemo() {
  const { semantic } = useTheme();
  const tokens = semantic.spacing.component;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {Object.entries(tokens).map(([name, value]) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 40, fontSize: 12 }}>{name}</span>
          <div
            style={{
              width: value,
              height: 24,
              backgroundColor: 'var(--color-action-primary-default, #6366F1)',
              borderRadius: 4,
            }}
          />
          <span style={{ fontSize: 12, opacity: 0.6 }}>{value}px</span>
        </div>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Tokens/Spacing',
  component: SpacingDemo,
};

export default meta;
type Story = StoryObj<typeof SpacingDemo>;

export const ComponentSpacing: Story = {};
