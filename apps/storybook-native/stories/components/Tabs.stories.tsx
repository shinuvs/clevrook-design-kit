import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tab, TabList, TabPanel, Tabs, Text } from '@clevrook/native';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: function Render() {
    const [tab, setTab] = useState('explore');
    return (
      <Tabs value={tab} onChange={setTab}>
        <TabList>
          <Tab value="explore">Explore</Tab>
          <Tab value="trips">Trips</Tab>
          <Tab value="saved">Saved</Tab>
          <Tab value="profile">Profile</Tab>
        </TabList>
        <TabPanel value="explore">
          <Text>Discover new destinations and experiences.</Text>
        </TabPanel>
        <TabPanel value="trips">
          <Text>Your upcoming and past trips.</Text>
        </TabPanel>
        <TabPanel value="saved">
          <Text>Places you've bookmarked.</Text>
        </TabPanel>
        <TabPanel value="profile">
          <Text>Account settings and preferences.</Text>
        </TabPanel>
      </Tabs>
    );
  },
};

export const WithDisabled: Story = {
  render: function Render() {
    const [tab, setTab] = useState('explore');
    return (
      <Tabs value={tab} onChange={setTab}>
        <TabList>
          <Tab value="explore">Explore</Tab>
          <Tab value="trips" disabled>
            Trips
          </Tab>
          <Tab value="saved">Saved</Tab>
        </TabList>
        <TabPanel value="explore">
          <Text>Explore tab content</Text>
        </TabPanel>
        <TabPanel value="saved">
          <Text>Saved tab content</Text>
        </TabPanel>
      </Tabs>
    );
  },
};
