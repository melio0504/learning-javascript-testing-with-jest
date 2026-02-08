export default function analyzeArray(arr) {
  if (arr.length === 0) {
    return {
      average: 0,
      min: null,
      max: null,
      length: 0,
    };
  }

  const average = arr.reduce((acc, curr) => acc + curr, 0) / arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const length = arr.length;

  return {
    average,
    min,
    max,
    length,
  };
}
