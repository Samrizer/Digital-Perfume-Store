import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

const SignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!fullName || fullName.trim().length < 2) e.fullName = 'Full name is required';
    if (!email) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email address';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    if (confirm !== password) e.confirm = 'Passwords do not match';
    if (!agree) e.agree = 'You must agree to the terms';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setIsSubmitting(true);
    setMessage('');

    // Mock API call to create account
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage('Account created successfully. Redirecting to sign in...');
      setTimeout(() => navigate('/login', { replace: true }), 900);
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card" role="region" aria-labelledby="signup-heading">
        <h2 id="signup-heading">Create your account</h2>
        <p className="muted">Join us for exclusive offers and tailored recommendations.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="fullname">Full name</label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={errors.fullName ? 'fullname-error' : undefined}
            />
            {errors.fullName && (
              <div id="fullname-error" className="field-error" role="alert">{errors.fullName}</div>
            )}
          </div>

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
              <div id="email-error" className="field-error" role="alert">{errors.email}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={errors.password ? 'true' : 'false'}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            {errors.password && (
              <div id="password-error" className="field-error" role="alert">{errors.password}</div>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="confirm">Confirm password</label>
            <input
              id="confirm"
              name="confirm"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={errors.confirm ? 'true' : 'false'}
              aria-describedby={errors.confirm ? 'confirm-error' : undefined}
            />
            {errors.confirm && (
              <div id="confirm-error" className="field-error" role="alert">{errors.confirm}</div>
            )}
          </div>

          <div className="form-row form-row-inline">
            <label className="checkbox">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>I agree to the <a href="#terms">terms</a></span>
            </label>
            {errors.agree && <div className="field-error" role="alert">{errors.agree}</div>}
          </div>

          <div className="form-actions">
            <button className="btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </button>
          </div>

          {message && (
            <div className="success-message" role="status" aria-live="polite">{message}</div>
          )}

          <div className="signup-cta" style={{marginTop: '16px', textAlign: 'center'}}>
            <span>Already have an account? </span>
            <Link to="/login" style={{color: '#d4a574', fontWeight: 700}}>Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SignUp
