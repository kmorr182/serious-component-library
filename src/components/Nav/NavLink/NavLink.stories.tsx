import type { Meta, StoryObj } from '@storybook/react-vite'
import { NavLink } from './NavLink'

const meta = {
  title: 'Components/Nav/NavLink',
  component: NavLink,
  args: {
    href: '#products',
    children: 'Products',
  },
} satisfies Meta<typeof NavLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** The page you're on is underlined. */
export const Current: Story = {
  args: { current: true },
}
