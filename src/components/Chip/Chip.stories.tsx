import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Chip } from './Chip'

const meta = {
  title: 'Components/Chip',
  component: Chip,
  args: {
    children: 'Design',
    onClick: fn(),
  },
  argTypes: {
    color: {
      control: 'select',
      options: ['emerald', 'violet', 'amber', 'cobalt', 'ruby', 'forest', 'wine', 'slate', 'magenta'],
    },
  },
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

export const Unselected: Story = {}

export const Selected: Story = {
  args: { selected: true, color: 'violet' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledSelected: Story = {
  name: 'Disabled + selected',
  args: { disabled: true, selected: true, color: 'violet' },
}

export const Group: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      <Chip {...args} color="emerald">
        Design
      </Chip>
      <Chip {...args} selected color="violet">
        Research
      </Chip>
      <Chip {...args} color="amber">
        Urgent
      </Chip>
      <Chip {...args} color="cobalt">
        Draft
      </Chip>
      <Chip {...args} color="ruby">
        Review
      </Chip>
      <Chip {...args} color="forest">
        Done
      </Chip>
      <Chip {...args} color="magenta">
        Fun
      </Chip>
    </div>
  ),
}
