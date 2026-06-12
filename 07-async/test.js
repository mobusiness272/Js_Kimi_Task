const { fetchUsers, fetchUserById, createUserSummary } = require('./solution');

// Mock fetch
global.fetch = jest.fn();

describe('Task 7: API Data Fetching', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('fetches users successfully', async () => {
    const mockUsers = [
      { id: 1, name: "Ahmed", email: "ahmed@test.com", age: 25, isActive: true },
      { id: 2, name: "Sara", email: "sara@test.com", age: 30, isActive: false }
    ];

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers
    });

    const users = await fetchUsers('https://api.example.com/users');
    expect(users).toEqual(mockUsers);
    expect(fetch).toHaveBeenCalledWith('https://api.example.com/users');
  });

  test('returns empty array on error', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'));

    const users = await fetchUsers('https://api.example.com/users');
    expect(users).toEqual([]);
  });

  test('fetches user by id', async () => {
    const mockUser = { id: 1, name: "Ahmed", email: "ahmed@test.com", age: 25, isActive: true };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });

    const user = await fetchUserById('https://api.example.com/users', 1);
    expect(user).toEqual(mockUser);
  });

  test('returns null for non-existent user', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404
    });

    const user = await fetchUserById('https://api.example.com/users', 999);
    expect(user).toBeNull();
  });

  test('creates correct summary', () => {
    const users = [
      { id: 1, name: "Ahmed", age: 20, isActive: true },
      { id: 2, name: "Sara", age: 30, isActive: true },
      { id: 3, name: "Ali", age: 40, isActive: false }
    ];

    const summary = createUserSummary(users);
    expect(summary.total).toBe(3);
    expect(summary.active).toBe(2);
    expect(summary.averageAge).toBe(30);
  });

  test('handles empty users array', () => {
    const summary = createUserSummary([]);
    expect(summary.total).toBe(0);
    expect(summary.active).toBe(0);
    expect(summary.averageAge).toBe(0);
  });
});
