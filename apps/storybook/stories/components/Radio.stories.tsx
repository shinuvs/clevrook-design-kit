import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Radio, RadioGroup } from '@clevrook/web';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/Radio',
  component: RadioGroup,
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Vertical: Story = {
  render: function Render() {
    const [value, setValue] = useState('economy');
    return (
      <RadioGroup value={value} onChange={setValue} name="class">
        <Radio value="economy" label="Economy" />
        <Radio value="premium" label="Premium" />
        <Radio value="business" label="Business" />
      </RadioGroup>
    );
  },
};

export const Horizontal: Story = {
  render: function Render() {
    const [value, setValue] = useState('one-way');
    return (
      <RadioGroup value={value} onChange={setValue} name="trip" orientation="horizontal">
        <Radio value="one-way" label="One way" />
        <Radio value="round-trip" label="Round trip" />
      </RadioGroup>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup value="economy" disabled name="class-disabled">
      <Radio value="economy" label="Economy" />
      <Radio value="premium" label="Premium" />
    </RadioGroup>
  ),
};
