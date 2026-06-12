import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { SearchInput } from '@clevrook/native';
import { Column } from '../helpers';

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
        onChangeText={setValue}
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
      <Column gap={16} style={{ maxWidth: 400 }}>
        <SearchInput size="sm" value={sm} onChangeText={setSm} onClear={() => setSm('')} fullWidth />
        <SearchInput size="md" value={md} onChangeText={setMd} onClear={() => setMd('')} fullWidth />
        <SearchInput size="lg" value={lg} onChangeText={setLg} onClear={() => setLg('')} fullWidth />
      </Column>
    );
  },
};
