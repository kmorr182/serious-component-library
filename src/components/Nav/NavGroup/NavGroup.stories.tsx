import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavLink } from '../NavLink'
import { NavGroup } from './NavGroup'

const meta = {
  title: 'Components/Nav/NavGroup',
  component: NavGroup,
  // Room for the open list, which would otherwise be cut off on the docs page.
  decorators: [
    (Story) => (
      <div style={{ minHeight: 180 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Options',
    children: [
      <NavLink key="profile" href="#profile">
        Profile
      </NavLink>,
      <NavLink key="notifications" href="#notifications">
        Notifications
      </NavLink>,
      <NavLink key="billing" href="#billing">
        Billing
      </NavLink>,
    ],
  },
} satisfies Meta<typeof NavGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** The button is underlined too when the current page is one of its links. */
export const ContainsCurrentPage: Story = {
  args: {
    children: [
      <NavLink key="profile" href="#profile">
        Profile
      </NavLink>,
      <NavLink key="billing" href="#billing" current>
        Billing
      </NavLink>,
    ],
  },
}

/** Lines up with the button's right edge, for a group near the right side of the page. */
export const AlignEnd: Story = {
  args: { align: 'end' },
  render: (args) => (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <NavGroup {...args} />
    </div>
  ),
}
