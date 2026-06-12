import type { Meta, StoryObj } from '@storybook/react';
import { useTheme } from '@clevrook/theme';

function ColorSwatch({ name, color }: { name: string; color: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div
        style={{
          width: 80,
          height: 48,
          backgroundColor: color,
          borderRadius: 8,
          border: '1px solid rgba(0,0,0,0.1)',
        }}
      />
      <span style={{ fontSize: 11 }}>{name}</span>
      <span style={{ fontSize: 10, opacity: 0.6 }}>{color}</span>
    </div>
  );
}

function ColorsDemo() {
  const { semantic } = useTheme();
  const { color } = semantic;

  const swatches = [
    ['background.primary', color.background.primary],
    ['background.secondary', color.background.secondary],
    ['background.tertiary', color.background.tertiary],
    ['text.primary', color.text.primary],
    ['text.secondary', color.text.secondary],
    ['text.tertiary', color.text.tertiary],
    ['action.primary', color.action.primary.default],
    ['action.secondary', color.action.secondary.default],
    ['action.danger', color.action.danger.default],
    ['status.success', color.status.success.background],
    ['status.warning', color.status.warning.background],
    ['status.error', color.status.error.background],
    ['status.info', color.status.info.background],
    ['border.default', color.border.default],
    ['focus.ring', color.focus.ring],
  ] as const;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {swatches.map(([name, value]) => (
        <ColorSwatch key={name} name={name} color={value} />
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Tokens/Colors',
  component: ColorsDemo,
};

export default meta;
type Story = StoryObj<typeof ColorsDemo>;

export const SemanticColors: Story = {};
