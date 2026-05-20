import React, { useState } from 'react';
import Header from '../components/Header';
import SocialButton from '../components/SocialButton';
import InputField from '../components/InputField';
import Button from '../components/Button';
import manWorkingImg from '../assets/man_working.png';
import { login } from '../Services/authService';

export default function Login({ onNavigateToSignup, onNavigateToPersonalDetails }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear errors when typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setApiError('');

    try {
      const responseData = await login(formData);
      alert(`Login Successful! Welcome back, ${responseData.first_name}!`);
      if (onNavigateToPersonalDetails) {
        const userData = {
          firstName: responseData.first_name,
          lastName: responseData.last_name,
          email: responseData.email,
        };
        onNavigateToPersonalDetails(userData);
      }    } catch (error) {
      if (error.response && error.response.data && error.response.data.detail) {
        const detail = error.response.data.detail;
        if (detail.toLowerCase().includes('email') || detail.toLowerCase().includes('registered')) {
          setErrors({ email: detail });
        } else if (detail.toLowerCase().includes('password') || detail.toLowerCase().includes('correct')) {
          setErrors({ password: detail });
        } else {
          setApiError(detail);
        }
      } else {
        setApiError('Unable to connect to the server. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Helper trigger buttons for visual evaluation
  const triggerEmailError = () => {
    setFormData({
      email: 'uisuleman@gmail.com_invalid',
      password: '',
    });
    setErrors({
      email: 'This email address is not registered with us',
    });
  };

  const triggerPasswordError = () => {
    setFormData({
      email: 'uisuleman@gmail.com',
      password: 'wrong_password',
    });
    setErrors({
      password: 'The password you enter is not correct',
    });
  };

  const triggerReset = () => {
    setFormData({
      email: '',
      password: '',
    });
    setErrors({});
    setApiError('');
  };

  return (
    <div className="app-container">
      {/* Left Form Column */}
      <div className="left-column">
        <Header actionText="Forget password?" onActionClick={() => { }} />

        <div className="auth-content-wrapper">
          <div className="auth-card">
            <h1 className="auth-title">Welcome Back</h1>

            {apiError && <div className="alert-error">{apiError}</div>}

            <div className="social-buttons-container">
              <SocialButton provider="apple" onClick={() => { }} />
              <SocialButton provider="google" onClick={() => { }} />
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <InputField
                label="Email address"
                name="email"
                type="email"
                placeholder="uisuleman@gmail.com"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
                disabled={isLoading}
              />

              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="********"
                value={formData.password}
                onChange={handleInputChange}
                error={errors.password}
                disabled={isLoading}
              />

              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Continue to profile'}
              </Button>
            </form>

            <div className="auth-footer">
              New to platform?{' '}
              <a
                href="#"
                className="auth-footer-link-green"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToSignup();
                }}
              >
                Sign up
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Background Image Column */}
      <div
        className="right-column"
        style={{ backgroundImage: `url(${manWorkingImg})` }}
        role="img"
        aria-label="Man working at a wooden desk with laptop and notebook"
      />
    </div>
  );
}

// Inline styles for the helper preview tray
const styles = {
  previewTray: {
    position: 'absolute',
    bottom: '16px',
    left: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#f1f3f5',
    padding: '8px 12px',
    borderRadius: '24px',
    border: '1px solid #e9ecef',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    zIndex: 1000,
  },
  trayLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#495057',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginRight: '4px',
  },
  trayBtn: {
    backgroundColor: '#ffffff',
    border: '1px solid #dee2e6',
    borderRadius: '12px',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#212529',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  trayBtnErr: {
    backgroundColor: '#fff5f5',
    border: '1px solid #ffc9c9',
    borderRadius: '12px',
    padding: '4px 10px',
    fontSize: '11px',
    fontWeight: '600',
    color: '#fa5252',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
};
