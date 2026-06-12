import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionItem, Text } from '@clevrook/native';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Itinerary: Story = {
  render: () => (
    <Accordion defaultOpen={['day1']} style={{ maxWidth: 480 }}>
      <AccordionItem id="day1" title="Day 1 — Arrival in Kyoto">
        <Text color="secondary">
          Check in at hotel, explore Gion district, dinner at local izakaya.
        </Text>
      </AccordionItem>
      <AccordionItem id="day2" title="Day 2 — Temples & gardens">
        <Text color="secondary">
          Visit Fushimi Inari, Kiyomizu-dera, and the Arashiyama bamboo grove.
        </Text>
      </AccordionItem>
      <AccordionItem id="day3" title="Day 3 — Nara day trip">
        <Text color="secondary">Train to Nara, Todai-ji temple, deer park, return to Kyoto.</Text>
      </AccordionItem>
    </Accordion>
  ),
};

export const FAQ: Story = {
  render: () => (
    <Accordion allowMultiple style={{ maxWidth: 480 }}>
      <AccordionItem id="cancel" title="What is the cancellation policy?">
        <Text color="secondary">Free cancellation up to 7 days before departure.</Text>
      </AccordionItem>
      <AccordionItem id="insurance" title="Is travel insurance included?">
        <Text color="secondary">Basic coverage is included. Upgrades available at checkout.</Text>
      </AccordionItem>
    </Accordion>
  ),
};
