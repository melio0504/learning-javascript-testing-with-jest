const shiftChar = (char, shift) => {
  const letter = char.charCodeAt(0);

  // this should handle uppercase
  if (letter >= 65 && letter <= 90) {
    return String.fromCharCode(((((letter - 65 + shift) % 26) + 26) % 26) + 65);
  }

  // and lowercase
  if (letter >= 97 && letter <= 122) {
    return String.fromCharCode(((((letter - 97 + shift) % 26) + 26) % 26) + 97);
  }

  return char;
};

export default function caesarCipher(string, shift) {
  return string
    .split('')
    .map((char) => shiftChar(char, shift))
    .join('');
}
