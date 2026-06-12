import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchInput } from '@clevrook/web';

const meta: Meta<typeof SearchInput> = {
  title: 'Components/SearchInput',
  component: SearchInput,
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
  render: function Render() {
    const [value, setValue] = useState('');
    return (
      <SearchInput
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onClear={() => setValue('')}
        fullWidth
        style={{ maxWidth: 400 }}
      />
    );
  },
};

export const Sizes: Story = {
  render: function Render() {
    const [sm, setSm] = useState('');
    const [md, setMd] = useState('Kyoto');
    const [lg, setLg] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 400 }}>
        <SearchInput size="sm" value={sm} onChange={(e) => setSm(e.target.value)} onClear={() => setSm('')} fullWidth />
        <SearchInput size="md" value={md} onChange={(e) => setMd(e.target.value)} onClear={() => setMd('')} fullWidth />
        <SearchInput size="lg" value={lg} onChange={(e) => setLg(e.target.value)} onClear={() => setLg('')} fullWidth />
      </div>
    );
  },
};
