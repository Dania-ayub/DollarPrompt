import React, { useState, useRef } from 'react';
import Header from '../components/Header';
import InputField from '../components/InputField';
import SelectField from '../components/SelectField';
import Button from '../components/Button';
import Stepper from '../components/Stepper';
import avatarDefault from '../assets/avatar_profile_photo.png';

const countryOptions = [
  { value: 'pk', label: 'Pakistan' },
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'gb', label: 'United Kingdom' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'in', label: 'India' },
];

const timezoneOptions = [
  { value: 'UTC+5', label: 'Pakistan Standard Time (UTC+5)' },
  { value: 'EST', label: 'Eastern Standard Time (EST)' },
  { value: 'CST', label: 'Central Standard Time (CST)' },
  { value: 'MST', label: 'Mountain Standard Time (MST)' },
  { value: 'PST', label: 'Pacific Standard Time (PST)' },
  { value: 'GMT', label: 'Greenwich Mean Time (GMT)' },
  { value: 'CET', label: 'Central European Time (CET)' },
  { value: 'IST', label: 'India Standard Time (IST)' },
];

const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'ur', label: 'Urdu' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ar', label: 'Arabic' },
  { value: 'hi', label: 'Hindi' },
];

const getOptionLabel = (options, value) =>
  options.find((option) => option.value === value)?.label || value;

export default function PersonalDetails({ userProfile, savedDetails, onContinue }) {
  const fullNameInit =
    userProfile
      ? `${userProfile.firstName || ''}${userProfile.lastName ? ' ' + userProfile.lastName : ''}`
      : 'Muhammad Suleman';

  const [profileImage, setProfileImage] = useState(savedDetails?.profileImage || avatarDefault);
  const [fullName, setFullName] = useState(savedDetails?.fullName || fullNameInit);
  const [email, setEmail] = useState(savedDetails?.email || userProfile?.email || 'uisuleman@gmail.com');
  const [phone, setPhone] = useState(savedDetails?.phone || '');
  const [country, setCountry] = useState(savedDetails?.country || '');
  const [timezone, setTimezone] = useState(savedDetails?.timezone || '');
  const [language, setLanguage] = useState(savedDetails?.language || '');

  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfileImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => setProfileImage(avatarDefault);

  const handleContinue = () => {
    if (onContinue) {
      onContinue({
        profileImage,
        fullName,
        email,
        phone,
        country,
        countryLabel: getOptionLabel(countryOptions, country),
        timezone,
        timezoneLabel: getOptionLabel(timezoneOptions, timezone),
        language,
        languageLabel: getOptionLabel(languageOptions, language),
      });
    }
  };

  return (
    <div className="pd-page">
      {/* ── Navbar ── */}
      <Header showHelp />

      {/* Green accent line under navbar */}
      <div className="pd-accent-line" />

      {/* ── Page heading section ── */}
      <div className="pd-heading-section">
        <h1 className="pd-page-title">Personal details</h1>
        <p className="pd-page-subtitle">
          This information is used for communication, account security, and to help us
          match you with relevant projects.
        </p>
      </div>

      {/* ── Main content: stepper + card ── */}
      <div className="pd-main">
        {/* Left: stepper sidebar */}
        <aside className="pd-stepper-col">
          <Stepper currentStep={1} />
        </aside>

        {/* Right: form card */}
        <div className="pd-card">
          {/* Profile photo section */}
          <div className="pd-photo-section">
            <div
              className="pd-avatar-wrapper"
              onClick={() => fileInputRef.current.click()}
            >
              <img
                src={profileImage}
                alt="Profile"
                className="pd-avatar"
              />
              <div className="pd-camera-badge">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
            </div>

            <div className="pd-photo-text">
              <span className="pd-photo-label">Update your profile photo</span>
              <button
                type="button"
                className="pd-remove-photo"
                onClick={handleRemovePhoto}
              >
                Remove photo
              </button>
            </div>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleImageUpload}
            />
          </div>

          {/* Form fields */}
          <form className="pd-form" onSubmit={(e) => e.preventDefault()}>
            {/* Row 1: Full name + Email */}
            <div className="pd-form-row">
              <InputField
                label="Full name"
                name="fullName"
                placeholder="Muhammad Suleman"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                helperText="This information is from your account"
              />
              <InputField
                label="Email address"
                name="email"
                type="email"
                placeholder="uisuleman@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helperText="This information is from your account"
              />
            </div>

            {/* Row 2: Phone + Country */}
            <div className="pd-form-row">
              <InputField
                label="Phone number"
                name="phone"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <SelectField
                label="Country"
                name="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Select country"
                options={countryOptions}
              />
            </div>

            {/* Row 3: Timezone + Language */}
            <div className="pd-form-row">
              <SelectField
                label="Timezone"
                name="timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                placeholder="Your preferred timezone"
                options={timezoneOptions}
              />
              <SelectField
                label="Langauge"
                name="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                placeholder="Select proffered language"
                options={languageOptions}
              />
            </div>

            {/* Continue button — right-aligned */}
            <div className="pd-btn-row">
              <Button
                type="button"
                onClick={handleContinue}
                className="pd-continue-btn"
              >
                Continue to professional details
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
