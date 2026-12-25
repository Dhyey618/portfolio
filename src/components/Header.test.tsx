import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Header } from './Header'

describe('Header', () => {
  it('renders a banner landmark with the default title and home link', () => {
    render(<Header />)

    const banner = screen.getByRole('banner')
    const homeLink = within(banner).getByRole('link', { name: 'Dhyey Ghetia' })

    expect(banner).toBeInTheDocument()
    expect(homeLink).toHaveAttribute('href', '#top')
  })

  it('reserves an accessible hidden logo slot when no logo is provided', () => {
    render(<Header />)

    const logoSlot = screen.getByTestId('logo-slot')

    expect(logoSlot).toBeInTheDocument()
    expect(logoSlot).toBeEmptyDOMElement()
    expect(logoSlot).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders a custom logo when provided', () => {
    render(<Header logo={<img src="/logo.svg" alt="DG logo" />} />)

    const logoSlot = screen.getByTestId('logo-slot')

    expect(logoSlot).not.toHaveAttribute('aria-hidden')
    expect(within(logoSlot).getByRole('img', { name: 'DG logo' })).toBeVisible()
  })

  it('renders a single primary navigation landmark with default section links', () => {
    render(<Header />)

    const navs = screen.getAllByRole('navigation')
    expect(navs).toHaveLength(1)

    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const expectedLinks = [
      ['About', '#about'],
      ['Education', '#education'],
      ['Experience', '#experience'],
      ['Projects', '#projects'],
      ['Contact', '#contact'],
    ]

    for (const [label, href] of expectedLinks) {
      const link = within(nav).getByRole('link', { name: label })
      expect(link).toHaveAttribute('href', href)
    }
  })

  it('supports custom title, skip target, and navigation items', () => {
    render(
      <Header
        title="Custom Name"
        skipTo="#portfolio-content"
        navItems={[
          { label: 'Skills', href: '#skills' },
          { label: 'Writing', href: '#writing' },
        ]}
      />,
    )

    expect(
      screen.getByRole('link', { name: 'Skip to main content' }),
    ).toHaveAttribute('href', '#portfolio-content')
    expect(screen.getByRole('link', { name: 'Custom Name' })).toBeVisible()

    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const links = within(nav).getAllByRole('link')
    expect(links).toHaveLength(2)
    expect(links[0]).toHaveAttribute('href', '#skills')
    expect(links[1]).toHaveAttribute('href', '#writing')
  })

  it('marks the active section link with aria-current="location"', () => {
    const { rerender } = render(<Header activeSection="projects" />)

    const nav = screen.getByRole('navigation', { name: 'Primary' })
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'location',
    )
    expect(
      within(nav).getByRole('link', { name: 'About' }),
    ).not.toHaveAttribute('aria-current')

    rerender(<Header activeSection="#education" />)
    expect(
      within(nav).getByRole('link', { name: 'Education' }),
    ).toHaveAttribute('aria-current', 'location')
  })

  it('places the skip link as the first keyboard-focusable element', async () => {
    const user = userEvent.setup()
    render(<Header />)

    await user.tab()
    expect(
      screen.getByRole('link', { name: 'Skip to main content' }),
    ).toHaveFocus()
    expect(
      screen.getByRole('link', { name: 'Skip to main content' }),
    ).toHaveAttribute('href', '#main-content')

    await user.tab()
    expect(screen.getByRole('link', { name: 'Dhyey Ghetia' })).toHaveFocus()
  })

  it('toggles the mobile navigation menu and wires aria-controls to the nav', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const nav = screen.getByRole('navigation', { name: 'Primary' })
    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', nav.id)

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAccessibleName('Close navigation menu')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAccessibleName('Open navigation menu')
  })

  it('closes the mobile menu on Escape and restores focus to the toggle button', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })
    await user.click(toggle)

    const aboutLink = screen.getByRole('link', { name: 'About' })
    aboutLink.focus()
    expect(aboutLink).toHaveFocus()

    await user.keyboard('{Escape}')

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('closes the mobile menu when a navigation link is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('link', { name: 'Experience' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
