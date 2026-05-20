import React from 'react';
import Header from '../components/Header';

export default function ProfileSubmitted() {
  return (
    <div className="submitted-page">
      <Header showHelp />
      <div className="submitted-accent-line" />

      <main className="submitted-content">
        <div className="submitted-check" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className="submitted-title">Profile submitted successfully</h1>
        <p className="submitted-copy">
          Our team manually reviews every expert application to maintain quality and trust
          on the platform.You&apos;ll receive an update via email once the review is complete
          within few days.
        </p>
      </main>
    </div>
  );
}
