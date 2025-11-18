import { useState } from 'react';

const initialState = {
  username: '',
  email: '',
  password: '',
};

const AuthForm = ({
  mode = 'login',
  onSubmit,
  onModeToggle,
  submitting = false,
  error = '',
}) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(formData, () => setFormData(initialState));
  };

  const isRegister = mode === 'register';

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>{isRegister ? 'Create account' : 'Welcome back'}</h2>
        <p>
          {isRegister
            ? 'Sign up to start tracking your tasks'
            : 'Sign in to view your tasks'}
        </p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        {isRegister && (
          <label className="form-field">
            <span>Username</span>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Jane Doe"
              minLength={3}
              required
            />
          </label>
        )}

        <label className="form-field">
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="form-field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            minLength={6}
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="primary" disabled={submitting}>
          {submitting
            ? 'Please wait...'
            : isRegister
              ? 'Sign up'
              : 'Sign in'}
        </button>
      </form>

      <p className="form-switch">
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          type="button"
          className="link"
          disabled={submitting}
          onClick={onModeToggle}
        >
          {isRegister ? 'Sign in' : 'Sign up'}
        </button>
      </p>
    </div>
  );
};

export default AuthForm;

