import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, Button, Navbar } from '@clevrook/native';
import { Row } from '../helpers';

const meta: Meta<typeof Navbar> = {
  title: 'Components/Navbar',
  component: Navbar,
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  render: () => (
    <Navbar
      brand="Minvoyage"
      links={[
        { label: 'Explore', href: '#', active: true },
        { label: 'Trips', href: '#' },
        { label: 'Saved', href: '#' },
      ]}
      actions={
        <Row gap={8}>
          <Button variant="ghost" size="sm">
            Sign in
          </Button>
          <Avatar name="Min Voyage" size="sm" />
        </Row>
      }
    />
  ),
};
