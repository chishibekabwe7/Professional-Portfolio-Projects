# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AI Engineering Consulting Landing Page**
- A modern, responsive landing page for showcasing AI engineering consulting services
- Built with Next.js 14, React, TypeScript, and Tailwind CSS
- Primary goal: Lead generation and service presentation

## Build and Development Commands

```bash
npm run dev        # Start development server with hot reload (http://localhost:3000)
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint for code quality
npm run type-check # Run TypeScript compiler check
```

**IMPORTANT**: Always run `npm run lint` and `npm run type-check` before marking any coding task as complete.

## Project Architecture

```
/
├── app/                   # Next.js App Router directory
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Main landing page
│   ├── globals.css       # Global styles & Tailwind imports
│   ├── api/              # API routes for form handling
│   └── components/       # React components
│       ├── Hero.tsx      # Hero section with main CTA
│       ├── ValueProps.tsx # Value proposition cards
│       ├── Services.tsx  # Services overview section
│       ├── Stats.tsx     # Statistics/social proof
│       ├── EmailSignup.tsx # Email capture form component
│       └── Footer.tsx    # Footer with contact info
├── public/               # Static assets (images, fonts)
├── lib/                  # Utility functions and helpers
└── types/                # TypeScript type definitions
```

## Key Dependencies

- **next**: ^14.0.0 - React framework with SSR/SSG
- **react** & **react-dom**: ^18.0.0 - UI library
- **typescript**: ^5.0.0 - Type safety
- **tailwindcss**: ^3.0.0 - Utility-first CSS framework
- **react-hook-form**: Form handling with validation
- **lucide-react**: Modern icon library
- **framer-motion**: Animation library for smooth interactions

## Development Guidelines

1. **Component Development**:
   - Use functional components with TypeScript
   - Implement proper prop typing
   - Keep components focused and reusable
   - Use Tailwind classes for styling

2. **Responsive Design**:
   - Mobile-first approach
   - Test on multiple viewport sizes
   - Use Tailwind's responsive utilities (sm:, md:, lg:, xl:)

3. **Performance**:
   - Use Next.js Image component for optimized images
   - Implement lazy loading where appropriate
   - Minimize bundle size

4. **Accessibility**:
   - Use semantic HTML elements
   - Include proper ARIA labels
   - Ensure keyboard navigation works
   - Test with screen readers

5. **Code Quality**:
   - Run lint and type-check before completing tasks
   - Follow ESLint rules
   - Write self-documenting code
   - Use meaningful variable and function names

## Testing Strategy

- Unit tests: Jest + React Testing Library for components
- Integration tests: Testing form submissions and API routes
- E2E tests: Consider Playwright or Cypress for critical user flows
- Accessibility tests: Use axe-core for automated a11y testing

## Form Handling

Email signup forms should:
- Use react-hook-form for validation
- Include proper error messages
- Show loading states during submission
- Display success confirmation
- Store leads appropriately (initially console.log, later integrate with CRM/database)

## SEO Considerations

- Use Next.js metadata API for SEO tags
- Implement Open Graph tags
- Create proper heading hierarchy
- Use semantic HTML structure
- Optimize Core Web Vitals

## Current Configuration

The `.claude/settings.local.json` file contains permissions for:
- `find` command execution
- `ls` command execution