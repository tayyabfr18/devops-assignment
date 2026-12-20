import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { describe, it, expect, afterEach } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
})

describe('Frontend App Tests', () => {
  it('displays the Get started heading', () => {
    render(<App />)
    expect(screen.getByText('CI/CD Pipeline Deployment Successful!')).toBeTruthy()
  })

  it('increments the counter when clicked', () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /count is 0/i })
    fireEvent.click(button)
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeTruthy()
  })
})

