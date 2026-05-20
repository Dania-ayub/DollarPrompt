import React, { useState } from 'react';
import Header from '../components/Header';
import SocialButton from '../components/SocialButton';
import InputField from '../components/InputField';
import Button from '../components/Button';
import manWorkingImg from '../assets/man_working.png';
import { signup } from '../Services/authService';

export default function Signup({ onNavigateToLogin, onNavigateToPersonalDetails }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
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
    // Clear field-specific error and general apiError as user types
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

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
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
      const responseData = await signup(formData);
      const userData = {
        firstName: responseData.first_name || formData.firstName,
        lastName: responseData.last_name || formData.lastName,
        email: responseData.email || formData.email,
      };
      if (onNavigateToPersonalDetails) {
        onNavigateToPersonalDetails(userData);
      } else {
        onNavigateToLogin();
      }
    } catch (error) {
      if (error.response && error.response.data && error.response.data.detail) {
        const detail = error.response.data.detail;
        if (detail.toLowerCase().includes('email')) {
          setErrors({ email: detail });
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

  return (
    <div className="app-container">
      {/* Left Form Column */}
      <div className="left-column">
        <Header actionText="join as a client" onActionClick={() => {}} />

        <div className="auth-content-wrapper">
          <div className="auth-card">
            <h1 className="auth-title">Sign up to find the work you love</h1>

            {apiError && <div className="alert-error">{apiError}</div>}

            <div className="social-buttons-container">
              <SocialButton provider="apple" onClick={() => {}} />
              <SocialButton provider="google" onClick={() => {}} />
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <InputField
                label="First name"
                name="firstName"
                placeholder="Muhammad"
                value={formData.firstName}
                onChange={handleInputChange}
                error={errors.firstName}
                disabled={isLoading}
              />

              <InputField
                label="Last name"
                name="lastName"
                placeholder="Suleman"
                value={formData.lastName}
                onChange={handleInputChange}
                error={errors.lastName}
                disabled={isLoading}
              />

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
                {isLoading ? 'Creating account...' : 'Continue to profile'}
              </Button>
            </form>

            <div className="auth-footer">
              Already have account?{' '}
              <a
                href="#"
                className="auth-footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToLogin();
                }}
              >
                Log in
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
