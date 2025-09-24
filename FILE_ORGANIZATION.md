# File Organization Documentation

## Overview

This document outlines the proper file organization following clean architecture principles and SOLID design patterns.

## Directory Structure

```
my-app/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Main page component
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── forms/                    # Form components
│   │   ├── array-2d-form.tsx     # Array dimensions form
│   │   └── index.ts              # Form exports
│   ├── table/                    # Table-related components
│   │   ├── table-header.tsx      # Input table header
│   │   ├── table-cell.tsx        # Input table cell
│   │   ├── data-table.tsx        # Input table structure
│   │   ├── validation-errors.tsx # Error display component
│   │   ├── table-inputs.tsx      # Main input table component
│   │   ├── result-table.tsx      # Main result table component
│   │   ├── result-table-header.tsx # Result table header
│   │   ├── result-table-row.tsx  # Result table row
│   │   ├── result-table-data.tsx # Result table data
│   │   └── index.ts              # Table exports
│   ├── ui/                       # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── table.tsx
│   │   └── ...
│   └── theme-toggle.tsx          # Theme toggle component
├── lib/                          # Business logic and utilities
│   ├── types/                    # TypeScript type definitions
│   │   ├── table-types.ts        # Table-related types
│   │   └── index.ts              # Type exports
│   ├── interfaces/               # Interface definitions
│   │   ├── table-interfaces.ts   # Table-related interfaces
│   │   └── index.ts              # Interface exports
│   ├── services/                 # Business logic services
│   │   ├── table-validator.ts    # Validation logic
│   │   ├── table-processor.ts    # Data processing
│   │   ├── table-state-manager.ts # State management
│   │   ├── sorting-strategies.ts # Sorting algorithms
│   │   ├── result-table-service.ts # Result table operations
│   │   └── index.ts              # Service exports
│   ├── hooks/                    # Custom React hooks
│   │   ├── use-table-management.ts # Table state management
│   │   └── use-result-table.ts   # Result table state
│   ├── stores/                   # State management stores
│   │   ├── array-dimensions-store.ts
│   │   └── index.ts
│   ├── validations/              # Validation schemas
│   │   ├── array-2d-schema.ts
│   │   ├── table-input-schema.ts
│   │   └── index.ts
│   ├── contexts/                 # React contexts
│   │   └── theme-context.tsx
│   └── utils/                    # Utility functions
│       ├── array-utils.ts        # Array utility functions
│       ├── validation-utils.ts   # Validation utility functions
│       └── index.ts              # Utility exports
├── public/                       # Static assets
│   ├── fonts/
│   └── ...
└── utils/                        # ❌ REMOVED - was incorrectly used for components
```

## Key Principles Applied

### 1. Separation of Concerns

- **Components**: Only UI logic and presentation
- **Services**: Business logic and data processing
- **Hooks**: State management and side effects
- **Utils**: Pure utility functions
- **Types**: Type definitions and interfaces

### 2. Single Responsibility Principle (SRP)

Each file has a single, well-defined responsibility:

- Form components handle form-specific UI
- Table components handle table-specific UI
- Services handle business logic
- Utils handle pure functions

### 3. Dependency Direction

- Components depend on services and hooks
- Services depend on types and interfaces
- Utils are independent and reusable
- No circular dependencies

### 4. Import/Export Strategy

- Use barrel exports (`index.ts`) for clean imports
- Group related functionality together
- Use named exports for better tree-shaking

## Migration Changes

### Moved Files

1. `utils/array-2D-form.tsx` → `components/forms/array-2d-form.tsx`
2. `utils/table-inputs.tsx` → `components/table/table-inputs.tsx`
3. `utils/result-table.tsx` → `components/table/result-table.tsx`

### Updated Imports

```typescript
// Before
import Array2DForm from "@/utils/array-2D-form";
import TableInputs from "@/utils/table-inputs";

// After
import { Array2DForm } from "@/components/forms";
import { TableInputs } from "@/components/table";
```

### New Utility Functions

Created proper utility functions in `lib/utils/`:

- `array-utils.ts`: Array manipulation functions
- `validation-utils.ts`: Validation helper functions

## Benefits of New Organization

### 1. **Maintainability**

- Clear separation of concerns
- Easy to locate and modify specific functionality
- Reduced cognitive load when working with code

### 2. **Scalability**

- Easy to add new components, services, or utilities
- Clear patterns for where new code should go
- Modular structure supports team development

### 3. **Testability**

- Services can be unit tested independently
- Components can be tested in isolation
- Utils are pure functions, easy to test

### 4. **Reusability**

- Components are properly organized by feature
- Services can be reused across components
- Utils are framework-agnostic

### 5. **Type Safety**

- Clear type definitions in dedicated folders
- Better IntelliSense and error detection
- Consistent interface usage

## Best Practices

### 1. **File Naming**

- Use kebab-case for file names
- Use descriptive names that indicate purpose
- Group related files in appropriate folders

### 2. **Import Organization**

- Use barrel exports for clean imports
- Group imports by type (external, internal, relative)
- Use named exports for better tree-shaking

### 3. **Component Structure**

- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props

### 4. **Service Design**

- Follow SOLID principles
- Use dependency injection
- Keep services stateless when possible

## Future Enhancements

1. **Feature-based Organization**: Consider organizing by features for larger applications
2. **Shared Components**: Create a shared components library
3. **API Layer**: Add dedicated API service layer
4. **Testing**: Add comprehensive test structure
5. **Documentation**: Add JSDoc comments for better documentation
