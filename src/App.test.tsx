import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import logoDark from './assets/logo-dark-mode.svg'
import logoLight from './assets/logo-light-mode.svg'
import App from './App'

describe('App', () => {
  it('renders the light and dark mode logos in the header slot', () => {
    render(<App />)

    const logoSlot = screen.getByTestId('logo-slot')
    const picture = logoSlot.querySelector('picture')
    const darkSource = picture?.querySelector('source')
    const lightImg = picture?.querySelector('img')

    expect(picture).toBeInTheDocument()
    expect(darkSource).toHaveAttribute('media', '(prefers-color-scheme: dark)')
    expect(darkSource).toHaveAttribute('srcset', logoDark)
    expect(lightImg).toHaveAttribute('src', logoLight)
    expect(lightImg).toHaveAttribute('alt', '')

    const banner = screen.getByRole('banner')
    expect(
      within(banner).getByRole('link', { name: 'Dhyey Ghetia' }),
    ).toBeVisible()
  })
})
