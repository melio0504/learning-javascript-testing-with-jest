import analyzeArray from '../src/analyzeArray';

describe('analyzeArray test', () => {
  test('returns correct statistics for a basic array', () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('handles an array with one number', () => {
    expect(analyzeArray([10])).toEqual({
      average: 10,
      min: 10,
      max: 10,
      length: 1,
    });
  });
});
