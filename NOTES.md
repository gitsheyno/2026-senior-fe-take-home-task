# Take-home Exercise – Notes

## Overview

First of all, thank you for designing this challenge.  
It was an enjoyable experience planning, prioritising features, and delivering within the given time while considering trade-offs.

---

## General Approach

I started by spending a few minutes thinking about the overall flow and structure.

I aimed to keep the implementation modular and maintainable, separating concerns where it made sense, while avoiding over-engineering given the time constraints.

The application uses server-side rendering (SSR) to fetch mocked trip data, which is then passed down to the main client component (`BookingFlow`). This component acts as the parent container and manages:

- The trip summary data
- The multi-step booking flow

The flow consists of three steps:

- Step 1 and Step 3 are simple placeholders
- Step 2 contains the main traveller details form

To ensure a smooth user experience, I lifted the form state to the top level so that data is **persistent across steps** and not lost during navigation.

The current step is managed via state, keeping the flow predictable and easy to extend.

---

## Form Handling & Validation

For form state and validation, I used:

- React Hook Form for efficient form state management
- Zod as a runtime validation layer and single source of truth

The form includes:

- Clear validation rules
- Accessible markup (labels, error associations, ARIA attributes)
- A reusable `FormField` component to reduce duplication and improve consistency

---

## Trade-offs

Given the time constraint (2–3 hours), I prioritised:

- Clear structure and readability
- Accessibility and validation
- A working end-to-end flow

Over:

- Advanced state management patterns
- Full design system abstraction
- Extensive performance optimisations

This implementation should be considered an **MVP (Minimum Viable Product)** that demonstrates the core flow and technical decisions.

---

## Potential Improvements (Production)

If this were a production system, I would improve:

### Testing

- Unit tests for validation and edge cases
- End-to-end tests for critical user journeys

### State Management

- Introduce reducers or a discriminated union pattern for better scalability and predictability

### Performance

- Further optimise images and fonts
- Improve loading strategies for assets

### Form Architecture

- Enhance the `FormField` component using render props or more flexible composition
- Create more reusable UI components (e.g. button, input, select, form primitives)

### Backend Integration

- Connect the form to a secure API for real submission
- Handle server-side validation and error states

### Design System

- Introduce a consistent design system with reusable components and variants
- Potentially integrate Storybook for documentation and development

### CI/CD & Infrastructure

- Add CI/CD pipelines
- Containerise the application for consistent deployment

---

## Technology Stack

- Next.js (Pages Router)
- React
- TypeScript
- React Hook Form
- Zod
- Tailwind CSS

---

## Use of AI Tools

I used AI tools (such as Lovable) to quickly prototype UI ideas and accelerate component structuring.

AI was also used to generate presentational components and repetitive boilerplate code.  
All outputs were carefully reviewed, adjusted, and validated with my own reasoning to ensure correctness and maintain full ownership of the implementation.
Adding Docs.
