import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Chip } from '@clevrook/web';

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
};

export default meta;
type Story = StoryObj<typeof Chip>;

const FILTERS = ['Beach', 'Adventure', 'Culture', 'Budget', 'Food'];

export const FilterPills: Story = {
  render: function Render() {
    const [selected, setSelected] = useState<string[]>(['Culture']);
    const toggle = (label: string) => {
      setSelected((prev) =>
        prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
      );
    };
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {FILTERS.map((label) => (
          <Chip
            key={label}
            selected={selected.includes(label)}
            onClick={() => toggle(label)}
          >
            {label}
          </Chip>
        ))}
      </div>
    );
  },
};

export const Removable: Story = {
  render: function Render() {
    const [tags, setTags] = useState(['Kyoto', 'Japan', 'Spring']);
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {tags.map((tag) => (
          <Chip key={tag} selected onRemove={() => setTags(tags.filter((t) => t !== tag))}>
            {tag}
          </Chip>
        ))}
      </div>
    );
  },
};
