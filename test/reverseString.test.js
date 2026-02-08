import reverseString from '../src/reverseString';

test('with string', () => {
  expect(reverseString('Neki Posa')).toBe('asoP ikeN');
});

test('throws error with no argument', () => {
  expect(reverseString()).toBeUndefined();
});

test('throws error with non-string argument', () => {
  expect(() => reverseString(44)).toThrow(TypeError);
});
