import type { Meta, StoryObj } from '@storybook/react';
import { Link } from '@clevrook/web';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Default: Story = {
  args: { children: 'View trip details', href: '#' },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Link href="#" size="sm">
        Small link
      </Link>
      <Link href="#" size="md">
        Medium link
      </Link>
      <Link href="#" size="lg">
        Large link
      </Link>
    </div>
  ),
};

export const Disabled: Story = {
  args: { children: 'Unavailable', href: '#', disabled: true },
};
