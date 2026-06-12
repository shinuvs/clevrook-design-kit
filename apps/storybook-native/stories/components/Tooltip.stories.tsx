import type { Meta, StoryObj } from '@storybook/react';
import { Button, Tooltip } from '@clevrook/native';
import { Row } from '../helpers';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  argTypes: {
    position: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  render: () => (
    <Tooltip content="Save this destination to your wishlist">
      <Button variant="outline">Press me</Button>
    </Tooltip>
  ),
};

export const Positions: Story = {
  render: () => (
    <Row gap={48} style={{ padding: 64, justifyContent: 'center' }}>
      <Tooltip content="Top tooltip" position="top">
        <Button variant="ghost" size="sm">
          Top
        </Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" position="bottom">
        <Button variant="ghost" size="sm">
          Bottom
        </Button>
      </Tooltip>
      <Tooltip content="Left tooltip" position="left">
        <Button variant="ghost" size="sm">
          Left
        </Button>
      </Tooltip>
      <Tooltip content="Right tooltip" position="right">
        <Button variant="ghost" size="sm">
          Right
        </Button>
      </Tooltip>
    </Row>
  ),
};
