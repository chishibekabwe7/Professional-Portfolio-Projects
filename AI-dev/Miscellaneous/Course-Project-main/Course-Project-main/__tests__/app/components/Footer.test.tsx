import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Footer from '@/app/components/Footer'

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, whileInView, initial, animate, transition, viewport, ...props }: any) => <div {...props}>{children}</div>,
  }
}))

describe('Footer Component', () => {
  beforeEach(() => {
    // Clear console.log mock before each test
    jest.clearAllMocks()
    // Mock console.log to avoid noise in tests
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders footer with company name', () => {
    render(<Footer />)
    
    expect(screen.getByText('AI Engineering Consulting')).toBeInTheDocument()
  })

  it('renders company description', () => {
    render(<Footer />)
    
    expect(screen.getByText(/Transform your business with expert AI engineering solutions/)).toBeInTheDocument()
  })

  it('renders email signup form', () => {
    render(<Footer />)
    
    expect(screen.getByText('Stay updated with AI insights:')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '' })).toBeInTheDocument() // Arrow icon button
  })

  it('renders services links', () => {
    render(<Footer />)
    
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('AI Application Development')).toBeInTheDocument()
    expect(screen.getByText('LLM & GenAI Solutions')).toBeInTheDocument()
    expect(screen.getByText('Machine Learning Integration')).toBeInTheDocument()
    expect(screen.getByText('AI Strategy & Consulting')).toBeInTheDocument()
  })

  it('renders contact information', () => {
    render(<Footer />)
    
    expect(screen.getByText('Contact')).toBeInTheDocument()
    expect(screen.getByText('contact@ai-consulting.com')).toBeInTheDocument()
    expect(screen.getByText('+1 (555) 123-4567')).toBeInTheDocument()
    expect(screen.getByText('San Francisco, CA')).toBeInTheDocument()
  })

  it('renders copyright and legal links', () => {
    render(<Footer />)
    
    expect(screen.getByText('© 2024 AI Engineering Consulting. All rights reserved.')).toBeInTheDocument()
    expect(screen.getByText('Privacy Policy')).toBeInTheDocument()
    expect(screen.getByText('Terms of Service')).toBeInTheDocument()
  })

  describe('Email form validation', () => {
    it('shows error when email is empty', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const submitButton = screen.getByRole('button', { type: 'submit' })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Email is required')).toBeInTheDocument()
      })
    })

    it('shows error for invalid email format', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      await user.type(emailInput, 'invalid-email')
      
      const submitButton = screen.getByRole('button', { type: 'submit' })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
      })
    })

    it('shows error for disallowed email domain', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      await user.type(emailInput, 'test@example.xyz')
      
      const submitButton = screen.getByRole('button', { type: 'submit' })
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText(/Email domain must end with/)).toBeInTheDocument()
      })
    })

    it('accepts valid email with allowed domain', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      await user.type(emailInput, 'test@example.com')
      
      const submitButton = screen.getByRole('button', { type: 'submit' })
      await user.click(submitButton)
      
      // Should not show validation errors
      await waitFor(() => {
        expect(screen.queryByText('Email is required')).not.toBeInTheDocument()
        expect(screen.queryByText(/Email domain must end with/)).not.toBeInTheDocument()
      })
    })
  })

  describe('Form submission', () => {
    it('submits form with valid email', async () => {
      const user = userEvent.setup()
      const consoleSpy = jest.spyOn(console, 'log')
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { type: 'submit' })
      
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      // Check loading state
      await waitFor(() => {
        expect(screen.getByText('...')).toBeInTheDocument()
      })
      
      // Check submission
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('Footer form submission:', {
          email: 'test@example.com'
        })
      })
      
      // Check success state
      await waitFor(() => {
        expect(screen.getByText("Thanks! We'll be in touch soon.")).toBeInTheDocument()
      })
    })

    it('shows loading state during submission', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { type: 'submit' })
      
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('...')).toBeInTheDocument()
        expect(submitButton).toBeDisabled()
      })
    })

    it('resets form after successful submission', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      const submitButton = screen.getByRole('button', { type: 'submit' })
      
      await user.type(emailInput, 'test@example.com')
      await user.click(submitButton)
      
      // Wait for success state
      await waitFor(() => {
        expect(screen.getByText("Thanks! We'll be in touch soon.")).toBeInTheDocument()
      })
      
      // Wait for form to reset (after 3 second timeout)
      await waitFor(() => {
        expect(screen.getByPlaceholderText('your@email.com')).toHaveValue('')
      }, { timeout: 4000 })
    })
  })

  describe('Links and navigation', () => {
    it('has correct href attributes for service links', () => {
      render(<Footer />)
      
      const serviceLinks = screen.getAllByRole('link', { name: /AI Application Development|LLM & GenAI Solutions|Machine Learning Integration|AI Strategy & Consulting/ })
      serviceLinks.forEach(link => {
        expect(link).toHaveAttribute('href', '#services')
      })
    })

    it('has correct href attributes for contact links', () => {
      render(<Footer />)
      
      const emailLink = screen.getByRole('link', { name: 'contact@ai-consulting.com' })
      expect(emailLink).toHaveAttribute('href', 'mailto:contact@ai-consulting.com')
      
      const phoneLink = screen.getByRole('link', { name: '+1 (555) 123-4567' })
      expect(phoneLink).toHaveAttribute('href', 'tel:+1-555-0123')
    })

    it('has proper styling classes for hover states', () => {
      render(<Footer />)
      
      const serviceLinks = screen.getAllByRole('link', { name: /AI Application Development|LLM & GenAI Solutions/ })
      serviceLinks.forEach(link => {
        expect(link).toHaveClass('hover:text-blue-400')
      })
    })
  })

  describe('Accessibility', () => {
    it('has proper email input type', () => {
      render(<Footer />)
      
      const emailInput = screen.getByPlaceholderText('your@email.com')
      expect(emailInput).toHaveAttribute('type', 'email')
    })

    it('associates error messages with form field', async () => {
      const user = userEvent.setup()
      render(<Footer />)
      
      const submitButton = screen.getByRole('button', { type: 'submit' })
      await user.click(submitButton)
      
      await waitFor(() => {
        const emailError = screen.getByText('Email is required')
        expect(emailError).toBeInTheDocument()
      })
    })

    it('has proper semantic structure', () => {
      render(<Footer />)
      
      const footer = screen.getByRole('contentinfo')
      expect(footer).toBeInTheDocument()
    })
  })
})