import caesarCipher from '../src/caesarCipher'; // Adjust path as needed

describe('caesarCipher test', () => {
  test('shifts lowercase letters correctly', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves case sensitivity', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('leaves punctuation and spaces unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });

  test('handles negative shifts', () => {
    expect(caesarCipher('def', -3)).toBe('abc');
  });

  test('handles large shifts (greater than 26)', () => {
    expect(caesarCipher('abc', 29)).toBe('def');
  });
});
