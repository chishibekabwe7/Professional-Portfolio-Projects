const ALLOWED_DOMAINS = [
  'com',
  'org', 
  'gov',
  'edu',
  'net',
  'io'
] as const

type AllowedDomain = typeof ALLOWED_DOMAINS[number]

export interface EmailValidationResult {
  isValid: boolean
  error?: string
}

export function validateEmail(email: string): EmailValidationResult {
  if (!email || typeof email !== 'string') {
    return {
      isValid: false,
      error: 'Email is required'
    }
  }

  const trimmedEmail = email.trim().toLowerCase()

  if (trimmedEmail.length === 0) {
    return {
      isValid: false,
      error: 'Email is required'
    }
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (!emailRegex.test(trimmedEmail)) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  const parts = trimmedEmail.split('@')
  if (parts.length !== 2) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  const [localPart, domainPart] = parts

  if (localPart.length === 0 || domainPart.length === 0) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  if (localPart.length > 64) {
    return {
      isValid: false,
      error: 'Email address is too long'
    }
  }

  if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  const domainExtension = domainPart.split('.').pop()
  
  if (!domainExtension) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  if (!ALLOWED_DOMAINS.includes(domainExtension as AllowedDomain)) {
    return {
      isValid: false,
      error: `Email domain must end with: ${ALLOWED_DOMAINS.map(d => `.${d}`).join(', ')}`
    }
  }

  if (domainPart.startsWith('.') || domainPart.endsWith('.') || domainPart.includes('..')) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  const domainLabels = domainPart.split('.')
  if (domainLabels.some(label => label.length === 0 || label.length > 63)) {
    return {
      isValid: false,
      error: 'Please enter a valid email address'
    }
  }

  return {
    isValid: true
  }
}

export function getEmailValidationForReactHookForm() {
  return {
    required: 'Email is required',
    validate: (value: string) => {
      const result = validateEmail(value)
      return result.isValid || result.error || 'Invalid email address'
    }
  }
}