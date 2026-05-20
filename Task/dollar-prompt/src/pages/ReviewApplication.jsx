import React, { useState } from 'react';
import Header from '../components/Header';
import Stepper from '../components/Stepper';
import Button from '../components/Button';
import avatarDefault from '../assets/avatar_profile_photo.png';

const displayValue = (value) => {
  if (Array.isArray(value)) return value.length > 0 ? value.join(', ') : 'Not provided';
  return value?.toString().trim() || 'Not provided';
};

export default function ReviewApplication({ personalDetails, professionalDetails, onBack, onSubmit }) {
  const [confirmedAccurate, setConfirmedAccurate] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const professionalLinks = [
    professionalDetails?.portfolio,
    professionalDetails?.linkedin,
    professionalDetails?.github,
  ].filter(Boolean);

  return (
    <div className="review-page">
      <Header showHelp />
      <div className="review-accent-line" />

      <main className="review-shell">
        <section className="review-heading-section">
          <h1 className="review-page-title">Review your application</h1>
          <p className="review-page-subtitle">
            Please review all information before submitting. You can edit any
            section by clicking the edit button.
          </p>
        </section>

        <div className="review-main">
          <aside className="review-stepper-col">
            <Stepper currentStep={3} />
          </aside>

          <section className="review-card" aria-label="Application review">
            <h2 className="review-section-heading">Personal details</h2>

            <div className="review-personal">
              <img
                src={personalDetails?.profileImage || avatarDefault}
                alt="Profile"
                className="review-avatar"
              />

              <div className="review-info-grid">
                <div className="review-info-item">
                  <span className="review-info-label">Name</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.fullName)}
                  </strong>
                </div>
                <div className="review-info-item">
                  <span className="review-info-label">Email</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.email)}
                  </strong>
                </div>
                <div className="review-info-item">
                  <span className="review-info-label">Phone number</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.phone)}
                  </strong>
                </div>
                <div className="review-info-item">
                  <span className="review-info-label">Location</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.countryLabel)}
                  </strong>
                </div>
                <div className="review-info-item">
                  <span className="review-info-label">Timezone</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.timezoneLabel)}
                  </strong>
                </div>
                <div className="review-info-item">
                  <span className="review-info-label">Language</span>
                  <strong className="review-info-value">
                    {displayValue(personalDetails?.languageLabel)}
                  </strong>
                </div>
              </div>
            </div>

            <div className="review-section-gap" />

            <h2 className="review-section-heading">Professional details</h2>
            <div className="review-detail-stack">
              <div className="review-detail-item">
                <span className="review-info-label">Professional title</span>
                <strong className="review-info-value">
                  {displayValue(professionalDetails?.profileTitle)}
                </strong>
              </div>

              <div className="review-detail-item">
                <span className="review-info-label">Professional summary</span>
                <p className="review-summary">
                  {displayValue(professionalDetails?.summary)}
                </p>
              </div>

              <div className="review-detail-item">
                <span className="review-info-label">Area of expertise</span>
                <div className="review-pill-row">
                  {professionalDetails?.expertise?.length ? (
                    professionalDetails.expertise.map((item) => (
                      <span className="review-pill active" key={item}>
                        {item}
                      </span>
                    ))
                  ) : (
                    <strong className="review-info-value">Not provided</strong>
                  )}
                </div>
              </div>

              <div className="review-detail-item">
                <span className="review-info-label">Technical skills</span>
                <div className="review-pill-row">
                  {professionalDetails?.technicalSkills?.length ? (
                    professionalDetails.technicalSkills.map((item) => (
                      <span className="review-pill muted" key={item}>
                        {item}
                      </span>
                    ))
                  ) : (
                    <strong className="review-info-value">Not provided</strong>
                  )}
                </div>
              </div>

              <div className="review-two-col">
                <div className="review-detail-item">
                  <span className="review-info-label">Year of experience</span>
                  <strong className="review-info-value">
                    {displayValue(professionalDetails?.experience)}
                  </strong>
                </div>
                <div className="review-detail-item">
                  <span className="review-info-label">Availability</span>
                  <strong className="review-info-value">
                    {displayValue(professionalDetails?.availability)}
                  </strong>
                </div>
              </div>

              <div className="review-detail-item">
                <span className="review-info-label">Certifications</span>
                <strong className="review-info-value">
                  {displayValue(professionalDetails?.certifications)}
                </strong>
              </div>

              <div className="review-detail-item">
                <span className="review-info-label">Professional links</span>
                <strong className="review-info-value">
                  {displayValue(professionalLinks)}
                </strong>
              </div>
            </div>

            <div className="review-confirmations">
              <label className="review-confirm-row">
                <input
                  type="checkbox"
                  checked={confirmedAccurate}
                  onChange={() => setConfirmedAccurate((value) => !value)}
                />
                <span>
                  I confirm that the information provided is accurate and complete
                </span>
              </label>

              <label className="review-confirm-row">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={() => setAcceptedTerms((value) => !value)}
                />
                <span>
                  I accept to the terms &amp; conditions, privacy policy, seller &amp;
                  buyer usage policy
                </span>
              </label>
            </div>

            <div className="review-actions">
              <button type="button" className="review-back-btn" onClick={onBack}>
                Back
              </button>
              <Button
                type="button"
                className="review-submit-btn"
                onClick={onSubmit}
              >
                Submit your profile
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
