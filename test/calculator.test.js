import calculator from '../src/calculator';

describe('Calculator Validation', () => {
  test('throws error when inputs are strings', () => {
    expect(() => calculator.add('5', 5)).toThrow(
      'Both arguments must be numbers',
    );
  });

  test('throws error when arguments are missing', () => {
    expect(() => calculator.multiply(5)).toThrow(
      'Both arguments must be numbers',
    );
  });

  test('throws error when dividing by zero', () => {
    expect(() => calculator.divide(10, 0)).toThrow('You cannot divide by zero');
  });
});

describe('Calculator Edge Cases', () => {
  test('handles negative numbers', () => {
    expect(calculator.add(-5, -2)).toBe(-7);
  });

  test('handles floating point addition', () => {
    expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('Normal Cases', () => {
  test('adding two numbers', () => {
    expect(calculator.add(6, 7)).toBe(13);
  });

  test('subtracting two numbers', () => {
    expect(calculator.subtract(10, 5)).toBe(5);
  });

  test('multiplying two numbers', () => {
    expect(calculator.multiply(5, 5)).toBe(25);
  });

  test('dividing two numbers', () => {
    expect(calculator.divide(50, 5)).toBe(10);
  });
});
