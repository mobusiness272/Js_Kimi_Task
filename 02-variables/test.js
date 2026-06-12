const { calculateTotalPrice } = require('./solution');

describe('Task 2: Product Price Calculator', () => {
  test('calculates total with discount', () => {
    expect(calculateTotalPrice(100, 2, 10)).toBe(180);
  });

  test('calculates total without discount', () => {
    expect(calculateTotalPrice(50, 3, 0)).toBe(150);
  });

  test('calculates with 50% discount', () => {
    expect(calculateTotalPrice(200, 1, 50)).toBe(100);
  });

  test('handles zero quantity', () => {
    expect(calculateTotalPrice(100, 0, 10)).toBe(0);
  });

  test('handles decimal prices', () => {
    expect(calculateTotalPrice(99.99, 2, 5)).toBeCloseTo(189.98, 2);
  });
});
