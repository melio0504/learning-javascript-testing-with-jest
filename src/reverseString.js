export default function reverseString(string) {
  if (!string) return string;

  return string.split('').reverse().join('');
}