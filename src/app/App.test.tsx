import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it.each([
    ['/', 'Home'],
    ['/workout', 'Workout'],
    ['/history', 'History'],
    ['/stats', 'Stats'],
    ['/more', 'More'],
  ])('renders %s with the %s heading', (path, heading) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: heading, level: 1 })).toBeInTheDocument()
  })

  it('renders the primary navigation', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('navigation', {
        name: 'Primary navigation',
      }),
    ).toBeInTheDocument()
  })

  it('navigates between primary pages', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('link', { name: 'Workout' }))

    expect(screen.getByRole('heading', { name: 'Workout', level: 1 })).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Workout' })).toHaveAttribute('aria-current', 'page')
  })

  it('redirects unknown routes to Home', () => {
    render(
      <MemoryRouter initialEntries={['/invalid-route']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Home', level: 1 })).toBeInTheDocument()
  })
})
