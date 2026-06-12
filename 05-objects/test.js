const { createUserProfile, updateProfile, getProfileSummary } = require('./solution');

describe('Task 5: User Profile Management', () => {
  test('creates user profile with correct structure', () => {
    const profile = createUserProfile("Sara", "sara@work.com", "developer");

    expect(profile).toHaveProperty('id');
    expect(profile.id).toBeGreaterThanOrEqual(1000);
    expect(profile.id).toBeLessThanOrEqual(9999);
    expect(profile.name).toBe("Sara");
    expect(profile.email).toBe("sara@work.com");
    expect(profile.role).toBe("developer");
    expect(profile.isActive).toBe(true);
    expect(profile).toHaveProperty('createdAt');
  });

  test('updates profile without changing id or createdAt', () => {
    const profile = createUserProfile("Sara", "sara@work.com", "developer");
    const originalId = profile.id;
    const originalDate = profile.createdAt;

    const updated = updateProfile(profile, { role: "senior developer" });

    expect(updated.id).toBe(originalId);
    expect(updated.createdAt).toBe(originalDate);
    expect(updated.role).toBe("senior developer");
    expect(updated.name).toBe("Sara");
  });

  test('can update multiple fields', () => {
    const profile = createUserProfile("Sara", "sara@work.com", "developer");
    const updated = updateProfile(profile, { role: "manager", isActive: false });

    expect(updated.role).toBe("manager");
    expect(updated.isActive).toBe(false);
  });

  test('generates correct summary string', () => {
    const profile = createUserProfile("Sara", "sara@work.com", "developer");
    const summary = getProfileSummary(profile);

    expect(summary).toContain("User: Sara");
    expect(summary).toContain("(developer)");
    expect(summary).toContain("Active since");
  });

  test('summary reflects updated role', () => {
    const profile = createUserProfile("Sara", "sara@work.com", "developer");
    const updated = updateProfile(profile, { role: "senior developer" });
    const summary = getProfileSummary(updated);

    expect(summary).toContain("(senior developer)");
  });
});
