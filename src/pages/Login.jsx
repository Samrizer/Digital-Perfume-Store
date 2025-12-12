import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const validate = () => {
    const e = {};
    if (!email) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email address';

    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';

    return e;
  };

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setIsSubmitting(true);
    setMessage('');
    // Mock API request
    setTimeout(() => {
      setIsSubmitting(false);
      // Build a friendly name from the email local-part
      const local = (email || '').split('@')[0] || 'User';
      const name = local.split(/[._-]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
      const user = { name, email };
      // set auth state
      try { login(user); } catch (e) {}
      setMessage('Signed in successfully.');
      // Redirect to homepage where header shows logged-in state
      navigate('/', { replace: true });
    }, 900);
  };

  return (
    <div className="login-container">
      <div className="login-card" role="region" aria-labelledby="login-heading">
        <h2 id="login-heading">Sign in to your account</h2>
        <p className="muted">Welcome back — enter your email and password to continue.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <div id="email-error" className="field-error" role="alert">
                {errors.email}
              </div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPassword((s) => !s)}
                aria-pressed={showPassword}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <div id="password-error" className="field-error" role="alert">
                {errors.password}
              </div>
            )}
          </div>

          <div className="form-row form-row-inline">
            <label className="checkbox">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <a className="forgot" href="#forgot">Forgot?</a>
          </div>

          <div className="form-actions">
            <button className="btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </div>

          {message && (
            <div className="success-message" role="status" aria-live="polite">
              {message}
            </div>
          )}

          <div className="signup-cta" style={{marginTop: '16px', textAlign: 'center'}}>
            <span>Don't have an account? </span>
            <Link to="/signup" style={{color: '#d4a574', fontWeight: 700}}>Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
