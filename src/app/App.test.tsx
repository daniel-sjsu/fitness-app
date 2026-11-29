import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the application heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Fitness App', level: 1 })).toBeInTheDocument()
  })

  it('renders the application description', () => {
    render(<App />)

    expect(screen.getByText('Personal workout tracking')).toBeInTheDocument()
  })
})
