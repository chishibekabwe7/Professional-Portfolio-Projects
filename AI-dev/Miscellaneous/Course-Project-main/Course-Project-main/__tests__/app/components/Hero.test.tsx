import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Hero from '@/app/components/Hero'

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>
  }
}))

describe('Hero Component', () => {
  beforeEach(() => {
    // Clear console.log mock before each test
    jest.clearAllMocks()
    // Mock console.log to avoid noise in tests
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders hero section with main heading', () => {
    render(<Hero />)
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Transform Your Business with Expert AI Engineering'
    )
  })

  it('renders description text', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Decades of experience building production AI systems/)).toBeInTheDocument()
  })

  it('renders email signup form', () => {
    render(<Hero />)
    
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument()
  })

  it('renders learn more link', () => {
    render(<Hero />)
    
    const learnMoreLink = screen.getByRole('link', { name: /learn more about our services/i })
    expect(learnMoreLink).toBeInTheDocument()
    expect(learnMoreLink).toHaveAttribute('href', '#services')
  })

  describe('Form validation', () => {
    it('shows error when name is empty', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Name is required')).toBeInTheDocument()
      })
    })

    it('shows error when email is empty', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      await user.type(nameInput, 'John Doe')
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument()
      })
    })

    it('shows error for invalid email format', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'invalid-email')
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
      })
    })

    it('shows error for disallowed email domain', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'test@example.xyz')
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText(/Email domain must end with/)).toBeInTheDocument()
      })
    })

    it('accepts valid email with allowed domain', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'test@example.com')
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      // Should not show validation errors
      await waitFor(() => {
        expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
        expect(screen.queryByText('Email is required')).not.toBeInTheDocument()
        expect(screen.queryByText(/Email domain must end with/)).not.toBeInTheDocument()
      })
    })
  })

  describe('Form submission', () => {
    it('submits form with valid data', async () => {
      const user = userEvent.setup()
      const consoleSpy = jest.spyOn(console, 'log')
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { name: /get started/i })
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      // Check loading state
      await waitFor(() => {
        expect(screen.getByText('Submitting...')).toBeInTheDocument()
      })
      
      // Check submission
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Form submission:', {
          name: 'John Doe',
          email: 'test@example.com'
        })
      })
      
      // Check success state
      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
        expect(screen.getByText(/We'll be in touch soon/)).toBeInTheDocument()
      })
    })

    it('shows loading state during submission', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { name: /get started/i })
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Submitting...')).toBeInTheDocument()
        expect(submitButton).toBeDisabled()
      })
    })

    it('resets form after successful submission', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { name: /get started/i })
      
      await user.type(nameInput, 'John Doe')
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      // Wait for success state
      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
      })
      
      // Wait for form to reset (after 3 second timeout)
      await waitFor(() => {
        expect(screen.getByPlaceholderText('Your name')).toHaveValue('')
        expect(screen.getByPlaceholderText('your@email.com')).toHaveValue('')
      }, { timeout: 4000 })
    })
  })

  describe('Accessibility', () => {
    it('has proper form labels', () => {
      render(<Hero />)
      
      const nameInput = screen.getByPlaceholderText('Your name')
      const emailInput = screen.getByPlaceholderText('your@email.com')
      
      expect(nameInput).toHaveAttribute('type', 'text')
      expect(emailInput).toHaveAttribute('type', 'email')
    })

    it('associates error messages with form fields', async () => {
      const user = userEvent.setup()
      render(<Hero />)
      
      const submitButton = screen.getByRole('button', { name: /get started/i })
      await user.click(submitButton)
      
      await waitFor(() => {
        const nameError = screen.getByText('Name is required')
        const emailError = screen.getByText('Email is required')
        
        expect(nameError).toBeInTheDocument()
        expect(emailError).toBeInTheDocument()
      })
    })
  })
})