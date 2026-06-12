import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Rating } from '@clevrook/web';

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Display: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Rating value={4.5} showValue />
      <Rating value={3} size="sm" />
      <Rating value={5} size="lg" showValue />
    </div>
  ),
};

export const Interactive: Story = {
  render: function Render() {
    const [value, setValue] = useState(3);
    return <Rating value={value} readOnly={false} onChange={setValue} showValue />;
  },
};
