import React from 'react';
import Logo from './Logo';

const HelpIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="help-icon"
    style={{ color: '#8e8e93', cursor: 'pointer', transition: 'color 0.2s' }}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export default function Header({ actionText, onActionClick, showHelp = false }) {
  return (
    <header className="nav-header">
      <Logo />
      {showHelp && (
        <div className="help-icon-wrapper" aria-label="Help">
          <HelpIcon />
        </div>
      )}
      {!showHelp && actionText && (
        <a
          href="#"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            if (onActionClick) onActionClick();
          }}
        >
          {actionText}
        </a>
      )}
    </header>
  );
}
