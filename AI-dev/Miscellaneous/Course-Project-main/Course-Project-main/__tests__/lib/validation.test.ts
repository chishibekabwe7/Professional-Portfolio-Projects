import { validateEmail, getEmailValidationForReactHookForm } from '@/lib/validation'

describe('validateEmail', () => {
  describe('Valid emails with allowed domains', () => {
    const validEmails = [
      'test@example.com',
      'user@company.org',
      'admin@university.edu',
      'contact@government.gov',
      'support@service.net',
      'hello@startup.io',
      'user.name@domain.com',
      'user+tag@domain.org',
      'user123@domain123.com',
      'a@b.com',
      'very.long.email.address@very.long.domain.name.com'
    ]

    validEmails.forEach(email => {
      it(`should validate ${email} as valid`, () => {
        const result = validateEmail(email)
        expect(result.isValid).toBe(true)
        expect(result.error).toBeUndefined()
      })
    })
  })

  describe('Invalid emails with disallowed domains', () => {
    const invalidDomainEmails = [
      'test@example.xyz',
      'user@domain.fake',
      'admin@site.invalid',
      'contact@server.test',
      'user@domain.co.uk',
      'test@example.biz',
      'user@domain.info',
      'admin@site.name'
    ]

    invalidDomainEmails.forEach(email => {
      it(`should reject ${email} due to invalid domain`, () => {
        const result = validateEmail(email)
        expect(result.isValid).toBe(false)
        expect(result.error).toContain('Email domain must end with')
        expect(result.error).toContain('.com, .org, .gov, .edu, .net, .io')
      })
    })
  })

  describe('Invalid email formats', () => {
    const invalidFormatTests = [
      { email: '', expectedError: 'Email is required' },
      { email: '   ', expectedError: 'Email is required' },
      { email: 'invalid', expectedError: 'Please enter a valid email address' },
      { email: 'invalid@', expectedError: 'Please enter a valid email address' },
      { email: '@domain.com', expectedError: 'Please enter a valid email address' },
      { email: 'user@@domain.com', expectedError: 'Please enter a valid email address' },
      { email: 'user@domain', expectedError: 'Please enter a valid email address' },
      { email: 'user@.com', expectedError: 'Please enter a valid email address' },
      { email: 'user@domain.', expectedError: 'Please enter a valid email address' },
      { email: '.user@domain.com', expectedError: 'Please enter a valid email address' },
      { email: 'user.@domain.com', expectedError: 'Please enter a valid email address' },
      { email: 'us..er@domain.com', expectedError: 'Please enter a valid email address' },
      { email: 'user@do..main.com', expectedError: 'Please enter a valid email address' }
    ]

    invalidFormatTests.forEach(({ email, expectedError }) => {
      it(`should reject "${email}" with error: ${expectedError}`, () => {
        const result = validateEmail(email)
        expect(result.isValid).toBe(false)
        expect(result.error).toBe(expectedError)
      })
    })
  })

  describe('Edge cases', () => {
    it('should handle null input', () => {
      const result = validateEmail(null as any)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Email is required')
    })

    it('should handle undefined input', () => {
      const result = validateEmail(undefined as any)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Email is required')
    })

    it('should handle non-string input', () => {
      const result = validateEmail(123 as any)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Email is required')
    })

    it('should trim whitespace', () => {
      const result = validateEmail('  test@example.com  ')
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('should handle case insensitive domains', () => {
      const result = validateEmail('USER@EXAMPLE.COM')
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })

    it('should reject very long local part', () => {
      const longLocal = 'a'.repeat(65)
      const result = validateEmail(`${longLocal}@example.com`)
      expect(result.isValid).toBe(false)
      expect(result.error).toBe('Email address is too long')
    })

    it('should accept max length local part (64 chars)', () => {
      const maxLocal = 'a'.repeat(64)
      const result = validateEmail(`${maxLocal}@example.com`)
      expect(result.isValid).toBe(true)
      expect(result.error).toBeUndefined()
    })
  })

  describe('Specific domain validation', () => {
    const domainTests = [
      { domain: 'com', valid: true },
      { domain: 'org', valid: true },
      { domain: 'gov', valid: true },
      { domain: 'edu', valid: true },
      { domain: 'net', valid: true },
      { domain: 'io', valid: true },
      { domain: 'co', valid: false },
      { domain: 'uk', valid: false },
      { domain: 'de', valid: false },
      { domain: 'fr', valid: false }
    ]

    domainTests.forEach(({ domain, valid }) => {
      it(`should ${valid ? 'accept' : 'reject'} .${domain} domain`, () => {
        const result = validateEmail(`test@example.${domain}`)
        expect(result.isValid).toBe(valid)
        if (!valid) {
          expect(result.error).toContain('Email domain must end with')
        }
      })
    })
  })
})

describe('getEmailValidationForReactHookForm', () => {
  it('should return validation config with required field', () => {
    const config = getEmailValidationForReactHookForm()
    expect(config.required).toBe('Email is required')
    expect(typeof config.validate).toBe('function')
  })

  it('should validate valid email through react-hook-form config', () => {
    const config = getEmailValidationForReactHookForm()
    const result = config.validate!('test@example.com')
    expect(result).toBe(true)
  })

  it('should return error message for invalid email through react-hook-form config', () => {
    const config = getEmailValidationForReactHookForm()
    const result = config.validate!('invalid@example.xyz')
    expect(typeof result).toBe('string')
    expect(result).toContain('Email domain must end with')
  })

  it('should return error message for empty email through react-hook-form config', () => {
    const config = getEmailValidationForReactHookForm()
    const result = config.validate!('')
    expect(result).toBe('Email is required')
  })
})