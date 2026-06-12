const { validateUser } = require('./solution');

describe('Task 3: Form Validation', () => {
  test('validates correct user', () => {
    const result = validateUser({
      name: "Ahmed",
      email: "ahmed@test.com",
      age: 25,
      password: "secure123"
    });
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  test('detects short name', () => {
    const result = validateUser({
      name: "Al",
      email: "al@test.com",
      age: 25,
      password: "secure123"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Name must be at least 3 characters");
  });

  test('detects invalid email', () => {
    const result = validateUser({
      name: "Ali",
      email: "invalid-email",
      age: 25,
      password: "secure123"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Email must contain @ and .");
  });

  test('detects underage user', () => {
    const result = validateUser({
      name: "Ali",
      email: "ali@test.com",
      age: 16,
      password: "secure123"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Age must be 18 or older");
  });

  test('detects short password', () => {
    const result = validateUser({
      name: "Ali",
      email: "ali@test.com",
      age: 25,
      password: "123"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Password must be at least 6 characters");
  });

  test('returns all errors for invalid user', () => {
    const result = validateUser({
      name: "Al",
      email: "bad",
      age: 10,
      password: "12"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toHaveLength(4);
  });
});
