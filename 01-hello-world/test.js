const { sayHello } = require('./solution');

describe('Task 1: Hello World', () => {
  test('should return greeting with name', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    sayHello('Ahmed');
    expect(consoleSpy).toHaveBeenCalledWith('Hello, Ahmed! Welcome to JavaScript.');
    consoleSpy.mockRestore();
  });

  test('should work with different names', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    sayHello('Sara');
    expect(consoleSpy).toHaveBeenCalledWith('Hello, Sara! Welcome to JavaScript.');
    consoleSpy.mockRestore();
  });
});
