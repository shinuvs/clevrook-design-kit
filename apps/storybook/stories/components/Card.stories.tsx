import type { Meta, StoryObj } from '@storybook/react';
import { Button, Card, Text, Badge } from '@clevrook/web';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: (
      <Text variant="body-md" color="secondary">
        A simple card for trip summaries and destination details.
      </Text>
    ),
  },
};

export const WithTitleAndFooter: Story = {
  render: () => (
    <Card
      title="Kyoto, Japan"
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge variant="primary">Popular</Badge>
          <Button variant="primary" size="sm">
            View trip
          </Button>
        </div>
      }
      style={{ maxWidth: 360 }}
    >
      <Text variant="body-md" color="secondary">
        7 days · Culture & food · Best in spring
      </Text>
    </Card>
  ),
};

export const Flat: Story = {
  args: {
    elevated: false,
    children: <Text>Flat card without shadow</Text>,
  },
};
