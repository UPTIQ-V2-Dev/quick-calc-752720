# Simple Calculator App - Frontend Implementation Plan

## Project Overview
A simple calculator application built with React 19, Vite, shadcn/ui, and Tailwind v4 featuring basic arithmetic operations with a clean, responsive interface.

## Technical Stack
- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **State Management**: React hooks (useState, useReducer)
- **Type Safety**: TypeScript
- **Testing**: Vitest + React Testing Library + MSW
- **Build Tool**: Vite

## Page Structure & Implementation Plan

### 1. Main Calculator Page (`src/pages/Calculator.tsx`)
**Components Needed:**
- `CalculatorDisplay` - Shows current input/result
- `CalculatorKeypad` - Grid of operation buttons
- `CalculatorHistory` - Optional history sidebar

**Utils:**
- `src/utils/calculator.ts` - Core calculation logic
- `src/utils/formatNumber.ts` - Number formatting utilities

**Types:**
- `src/types/calculator.ts` - Calculator state and operation types

**Features:**
- Basic arithmetic operations (+, -, *, /)
- Clear/reset functionality
- Decimal point support
- Keyboard input support
- Error handling for invalid operations

### 2. Layout Components

#### App Layout (`src/components/layout/AppLayout.tsx`)
- Main container with responsive design
- Header with app title
- Footer with credits/info

#### Navigation (`src/components/layout/Navigation.tsx`)
- Simple header navigation (if needed)
- Theme toggle button

### 3. Core Calculator Components

#### Calculator Display (`src/components/calculator/CalculatorDisplay.tsx`)
- Current calculation display
- Result display with proper formatting
- Error message display
- Auto-sizing text based on length

#### Calculator Keypad (`src/components/calculator/CalculatorKeypad.tsx`)
- Grid layout for buttons (4x5 or 4x4)
- Number buttons (0-9)
- Operation buttons (+, -, *, /, =)
- Clear buttons (C, CE)
- Decimal point button

#### Calculator Button (`src/components/calculator/CalculatorButton.tsx`)
- Reusable button component
- Different variants for numbers, operations, special functions
- Keyboard event handling
- Visual feedback on press

#### Calculator History (`src/components/calculator/CalculatorHistory.tsx`) - Optional
- List of previous calculations
- Clear history functionality
- Copy result to current calculation

### 4. Hooks & State Management

#### Custom Hooks (`src/hooks/`)
- `useCalculator.ts` - Main calculator state and logic
- `useKeyboardInput.ts` - Keyboard event handling
- `useCalculatorHistory.ts` - History management (optional)

### 5. Utilities & Services

#### Calculator Logic (`src/utils/calculator.ts`)
- Core arithmetic operations
- Expression parsing and evaluation
- Error handling for division by zero, overflow
- Precision handling for floating-point operations

#### Formatting Utils (`src/utils/formatNumber.ts`)
- Number formatting with locale support
- Decimal precision management
- Large number abbreviation

### 6. Types & Interfaces (`src/types/calculator.ts`)
```typescript
type Operation = '+' | '-' | '*' | '/' | '=';
type CalculatorState = 'idle' | 'inputting' | 'calculated' | 'error';

interface CalculatorContext {
  display: string;
  previousValue: number | null;
  operation: Operation | null;
  state: CalculatorState;
  history: CalculationHistory[];
}
```

### 7. Styling & Theme

#### Theme Configuration
- Light/dark mode support using next-themes
- Custom calculator theme colors
- Responsive breakpoints for mobile/desktop

#### Component Styling
- Tailwind utility classes
- shadcn/ui components where applicable
- Custom CSS for calculator grid layout
- Animation for button presses

## Testing Strategy

### Testing Framework Setup
- **Test Runner**: Vitest
- **Component Testing**: React Testing Library
- **API Mocking**: MSW (if API integration needed)
- **Coverage**: Vitest coverage reports

### Test File Organization
```
src/
├── components/
│   └── __tests__/
│       ├── CalculatorDisplay.test.tsx
│       ├── CalculatorKeypad.test.tsx
│       └── CalculatorButton.test.tsx
├── hooks/
│   └── __tests__/
│       ├── useCalculator.test.ts
│       └── useKeyboardInput.test.ts
├── utils/
│   └── __tests__/
│       ├── calculator.test.ts
│       └── formatNumber.test.ts
└── pages/
    └── __tests__/
        └── Calculator.test.tsx
```

### Test Setup Files
- `src/setupTests.ts` - Global test configuration
- `src/test-utils.tsx` - Custom render functions with providers
- `vitest.config.ts` - Vitest configuration

### Unit Tests Coverage

#### Calculator Logic Tests (`src/utils/__tests__/calculator.test.ts`)
- Basic arithmetic operations (+, -, *, /)
- Edge cases (division by zero, overflow)
- Floating-point precision handling
- Invalid input handling
- Chain operations

#### Component Tests
**CalculatorDisplay Tests:**
- Renders current value correctly
- Shows error messages
- Handles long numbers with proper formatting
- Updates on state changes

**CalculatorKeypad Tests:**
- Renders all buttons correctly
- Button click events trigger correct actions
- Keyboard events work properly
- Visual feedback on button press

**Calculator Page Tests:**
- Full calculator functionality integration
- Keyboard navigation
- State persistence
- Error recovery

#### Hook Tests (`src/hooks/__tests__/`)
**useCalculator Tests:**
- State transitions (idle → inputting → calculated)
- Operation handling
- Clear functionality
- Error states
- Memory operations

**useKeyboardInput Tests:**
- Key mapping to calculator functions
- Event listener setup/cleanup
- Invalid key handling

### Integration Tests
- Complete calculation workflows
- Multi-step calculations
- Error handling and recovery
- History functionality (if implemented)

### Test Utilities (`src/test-utils.tsx`)
```typescript
// Custom render with providers
export const renderWithProviders = (component: ReactElement) => {
  return render(component, {
    wrapper: ({ children }) => (
      <ThemeProvider>
        {children}
      </ThemeProvider>
    ),
  });
};

// Calculator test helpers
export const performCalculation = (sequence: string[]) => {
  // Helper to simulate button press sequences
};
```

### Key Test Cases
1. **Basic Operations**: Test all four arithmetic operations
2. **Edge Cases**: Division by zero, very large numbers, precision errors
3. **User Interactions**: Button clicks, keyboard input, copy/paste
4. **State Management**: Proper state transitions and persistence
5. **Error Handling**: Invalid operations, recovery from errors
6. **Accessibility**: Screen reader support, keyboard navigation
7. **Responsive Design**: Mobile vs desktop layouts

### Mock Strategy
- Mock clipboard API for copy functionality
- Mock localStorage for history persistence
- Mock theme provider for theme tests

### Test Commands
```bash
npm run test          # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Generate coverage report
npm run test:ui       # Open Vitest UI
```

### Coverage Targets
- **Statements**: 90%+
- **Branches**: 85%+
- **Functions**: 90%+
- **Lines**: 90%+

## Implementation Phases

### Phase 1: Core Setup
- Project structure setup
- Basic calculator layout
- Number input functionality

### Phase 2: Operations
- Basic arithmetic operations
- Clear functionality
- Error handling

### Phase 3: Enhanced Features
- Keyboard support
- History (optional)
- Theme switching

### Phase 4: Polish & Testing
- Comprehensive test coverage
- Accessibility improvements
- Performance optimizations
- Mobile responsiveness

## Development Guidelines

### Code Standards
- TypeScript strict mode enabled
- ESLint + Prettier configuration
- Functional components with hooks
- Custom hooks for complex logic
- Component composition over inheritance

### Performance Considerations
- Memoization for expensive calculations
- Debounced keyboard input
- Lazy loading for history component
- Optimized re-renders with React.memo

### Accessibility
- ARIA labels for calculator buttons
- Keyboard navigation support
- Screen reader announcements for calculations
- High contrast theme support

This plan provides a comprehensive roadmap for building a robust, well-tested calculator application with modern React practices and thorough testing coverage.