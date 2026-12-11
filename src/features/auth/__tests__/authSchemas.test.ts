import { loginSchema, registerSchema } from '../authSchemas';

const validRegister = {
  firstName: 'Kumar',
  lastName: 'Perera',
  username: 'kumarp',
  email: 'kumar@example.com',
  password: 'secret1',
  confirmPassword: 'secret1',
};

describe('auth validation', () => {
  it('rejects a short username and password', () => {
    const r = loginSchema.safeParse({ username: 'ab', password: '123' });
    expect(r.success).toBe(false);
    if (!r.success) {
      const msgs = r.error.issues.map((i) => i.message);
      expect(msgs).toContain('Username must be at least 3 characters');
      expect(msgs).toContain('Password must be at least 6 characters');
    }
  });

  it('accepts valid login input and trims the username', () => {
    const r = loginSchema.safeParse({ username: '  emilys ', password: 'secret1' });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.username).toBe('emilys');
  });

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true);
  });

  it('flags mismatched passwords on the confirm field', () => {
    const r = registerSchema.safeParse({ ...validRegister, confirmPassword: 'secret2' });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.error.issues[0]?.path).toEqual(['confirmPassword']);
      expect(r.error.issues[0]?.message).toBe('Passwords do not match');
    }
  });

  it('rejects an invalid email', () => {
    const r = registerSchema.safeParse({ ...validRegister, email: 'not-an-email' });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.map((i) => i.message)).toContain('Enter a valid email');
  });
});
