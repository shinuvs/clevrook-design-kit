import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb, BreadcrumbItem } from '@clevrook/native';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem onPress={() => undefined}>Home</BreadcrumbItem>
      <BreadcrumbItem onPress={() => undefined}>Trips</BreadcrumbItem>
      <BreadcrumbItem active>Kyoto, Japan</BreadcrumbItem>
    </Breadcrumb>
  ),
};
