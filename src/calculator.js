const validate = (x, y) => {
  if (typeof x !== 'number' || typeof y !== 'number') {
    throw new Error('Both arguments must be numbers');
  }
};

export default calculator = {
  add(x, y) {
    validate(x, y);
    return x + y;
  },
  subtract(x, y) {
    validate(x, y);
    return x - y;
  },
  multiply(x, y) {
    validate(x, y);
    return x * y;
  },
  divide(x, y) {
    validate(x, y);
    if (y === 0) {
      throw new Error('You cannot divide by zero');
    }
    return x / y;
  },
};
