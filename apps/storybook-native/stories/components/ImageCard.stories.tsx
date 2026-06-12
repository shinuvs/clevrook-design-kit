import type { Meta, StoryObj } from '@storybook/react';
import { Badge, ImageCard, Rating } from '@clevrook/native';
import { Row } from '../helpers';

const meta: Meta<typeof ImageCard> = {
  title: 'Components/ImageCard',
  component: ImageCard,
};

export default meta;
type Story = StoryObj<typeof ImageCard>;

const KYOTO_IMAGE =
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=450&fit=crop';

export const Destination: Story = {
  render: () => (
    <ImageCard
      imageSrc={KYOTO_IMAGE}
      imageAlt="Kyoto temple at sunset"
      title="Kyoto, Japan"
      subtitle="7 days · Culture & temples"
      badge={<Badge variant="primary">Popular</Badge>}
      footer={<Rating value={4.8} showValue />}
      style={{ maxWidth: 320 }}
    />
  ),
};

export const Grid: Story = {
  render: () => (
    <Row gap={24} style={{ flexWrap: 'wrap' }}>
      <ImageCard
        imageSrc={KYOTO_IMAGE}
        imageAlt="Kyoto"
        title="Kyoto, Japan"
        subtitle="From $1,200"
        badge={<Badge variant="success">New</Badge>}
        footer={<Rating value={4.8} size="sm" />}
        style={{ width: 280 }}
      />
      <ImageCard
        imageSrc="https://images.unsplash.com/photo-1533104816936-62cfc28ac45b?w=600&h=450&fit=crop"
        imageAlt="Amalfi Coast"
        title="Amalfi Coast, Italy"
        subtitle="From $1,850"
        footer={<Rating value={4.6} size="sm" />}
        style={{ width: 280 }}
      />
      <ImageCard
        imageSrc="https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=600&h=450&fit=crop"
        imageAlt="Iceland"
        title="Reykjavik, Iceland"
        subtitle="From $2,100"
        badge={<Badge variant="warning">Limited</Badge>}
        footer={<Rating value={4.9} size="sm" />}
        style={{ width: 280 }}
      />
    </Row>
  ),
};
