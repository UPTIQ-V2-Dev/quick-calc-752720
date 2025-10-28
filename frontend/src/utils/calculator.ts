import type { Operation } from '../types/calculator';

export const MAX_DISPLAY_LENGTH = 12;
export const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
export const MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;

/**
 * Performs basic arithmetic operations
 */
export const performOperation = (
  previousValue: number,
  currentValue: number,
  operation: Operation
): number => {
  switch (operation) {
    case '+':
      return previousValue + currentValue;
    case '-':
      return previousValue - currentValue;
    case '*':
      return previousValue * currentValue;
    case '/':
      if (currentValue === 0) {
        throw new Error('Division by zero');
      }
      return previousValue / currentValue;
    case '=':
      return currentValue;
    default:
      throw new Error(`Unknown operation: ${operation}`);
  }
};

/**
 * Validates if a number is within safe calculation bounds
 */
export const isWithinSafeBounds = (value: number): boolean => {
  return value >= MIN_SAFE_INTEGER && value <= MAX_SAFE_INTEGER && isFinite(value);
};

/**
 * Formats a number for display with proper precision handling
 */
export const formatDisplayNumber = (value: number): string => {
  if (!isFinite(value)) {
    return 'Error';
  }

  // Handle very large numbers
  if (Math.abs(value) >= 1e12) {
    return value.toExponential(6);
  }

  // Handle very small numbers
  if (Math.abs(value) < 1e-6 && value !== 0) {
    return value.toExponential(6);
  }

  // Format with appropriate decimal places
  const formatted = parseFloat(value.toPrecision(12)).toString();
  
  // Limit display length
  if (formatted.length > MAX_DISPLAY_LENGTH) {
    if (formatted.includes('e')) {
      return value.toExponential(6);
    }
    return parseFloat(value.toPrecision(8)).toString();
  }

  return formatted;
};

/**
 * Parses a display string to a number
 */
export const parseDisplayValue = (display: string): number => {
  const parsed = parseFloat(display);
  return isNaN(parsed) ? 0 : parsed;
};

/**
 * Validates if a decimal point can be added to the current display
 */
export const canAddDecimal = (display: string): boolean => {
  return !display.includes('.') && display.length < MAX_DISPLAY_LENGTH - 1;
};

/**
 * Validates if a digit can be added to the current display
 */
export const canAddDigit = (display: string): boolean => {
  return display.length < MAX_DISPLAY_LENGTH;
};

/**
 * Handles floating-point precision issues
 */
export const roundToPrecision = (value: number, precision: number = 10): number => {
  return Math.round(value * Math.pow(10, precision)) / Math.pow(10, precision);
};

/**
 * Evaluates a mathematical expression safely
 */
export const evaluateExpression = (expression: string): number => {
  try {
    // Basic validation to prevent code injection
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
      throw new Error('Invalid characters in expression');
    }

    // Use Function constructor for safe evaluation (better than eval)
    const result = new Function(`'use strict'; return (${expression})`)();
    
    if (typeof result !== 'number') {
      throw new Error('Expression did not evaluate to a number');
    }

    if (!isWithinSafeBounds(result)) {
      throw new Error('Result exceeds safe calculation bounds');
    }

    return roundToPrecision(result);
  } catch (error) {
    throw new Error('Invalid expression');
  }
};

/**
 * Creates a calculation history entry
 */
export const createHistoryEntry = (
  expression: string,
  result: number
): { id: string; expression: string; result: number; timestamp: Date } => {
  return {
    id: crypto.randomUUID(),
    expression,
    result,
    timestamp: new Date()
  };
};