export type Operation = '+' | '-' | '*' | '/' | '=';

export type CalculatorState = 'idle' | 'inputting' | 'calculated' | 'error';

export interface CalculationHistory {
  id: string;
  expression: string;
  result: number;
  timestamp: Date;
}

export interface CalculatorContext {
  display: string;
  previousValue: number | null;
  operation: Operation | null;
  state: CalculatorState;
  history: CalculationHistory[];
  error?: string;
}

export type CalculatorAction = 
  | { type: 'INPUT_NUMBER'; payload: string }
  | { type: 'INPUT_OPERATION'; payload: Operation }
  | { type: 'CALCULATE' }
  | { type: 'CLEAR' }
  | { type: 'CLEAR_ALL' }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'DELETE_LAST' }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' };

export interface CalculatorButtonProps {
  value: string;
  onClick: (value: string) => void;
  variant?: 'number' | 'operation' | 'special' | 'equals';
  className?: string;
  disabled?: boolean;
}