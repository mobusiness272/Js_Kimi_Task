const { addToCart, removeFromCart, calculateCartTotal } = require('./solution');

describe('Task 4: Shopping Cart', () => {
  test('adds new item to cart', () => {
    const cart = addToCart([], { id: 1, name: "Phone", price: 500, quantity: 1 });
    expect(cart).toHaveLength(1);
    expect(cart[0].quantity).toBe(1);
  });

  test('increases quantity for existing item', () => {
    let cart = addToCart([], { id: 1, name: "Phone", price: 500, quantity: 1 });
    cart = addToCart(cart, { id: 1, name: "Phone", price: 500, quantity: 2 });
    expect(cart[0].quantity).toBe(3);
    expect(cart).toHaveLength(1);
  });

  test('adds different items', () => {
    let cart = addToCart([], { id: 1, name: "Phone", price: 500, quantity: 1 });
    cart = addToCart(cart, { id: 2, name: "Case", price: 20, quantity: 1 });
    expect(cart).toHaveLength(2);
  });

  test('removes item by id', () => {
    let cart = [
      { id: 1, name: "Phone", price: 500, quantity: 1 },
      { id: 2, name: "Case", price: 20, quantity: 1 }
    ];
    cart = removeFromCart(cart, 1);
    expect(cart).toHaveLength(1);
    expect(cart[0].id).toBe(2);
  });

  test('calculates total correctly', () => {
    const cart = [
      { id: 1, name: "Phone", price: 500, quantity: 2 },
      { id: 2, name: "Case", price: 20, quantity: 3 }
    ];
    expect(calculateCartTotal(cart)).toBe(1060);
  });

  test('calculates empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });
});
