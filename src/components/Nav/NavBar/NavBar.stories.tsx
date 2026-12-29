import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../../Button'
import { NavGroup } from '../NavGroup'
import { NavLink } from '../NavLink'
import { NavBar } from './NavBar'

const meta = {
  title: 'Components/Nav/NavBar',
  component: NavBar,
  // Room for the open "Options" list, which would otherwise be cut off on the docs page.
  decorators: [
    (Story) => (
      <div style={{ minHeight: 200 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    brand: <NavLink href="#home">Acme</NavLink>,
    actions: <Button size="sm">Sign out</Button>,
    children: [
      <NavLink key="products" href="#products" current>
        Products
      </NavLink>,
      <NavLink key="orders" href="#orders">
        Orders
      </NavLink>,
      <NavGroup key="options" label="Options" align="end">
        <NavLink href="#profile">Profile</NavLink>
        <NavLink href="#notifications">Notifications</NavLink>
        <NavLink href="#billing">Billing</NavLink>
      </NavGroup>,
    ],
  },
} satisfies Meta<typeof NavBar>

export default meta
type Story = StoryObj<typeof meta>

/** At 640px and narrower, the links move behind a menu button. */
export const Default: Story = {}

export const WithoutActions: Story = {
  args: { actions: undefined },
}

/** Scroll inside the box: the bar stays at the top. */
export const Sticky: Story = {
  args: { sticky: true },
  render: (args) => (
    <div style={{ height: 240, overflowY: 'auto', border: '1px solid var(--ruk-color-border)' }}>
      <NavBar {...args} />
      <div style={{ height: 600, padding: 16 }}>Page content</div>
    </div>
  ),
}
