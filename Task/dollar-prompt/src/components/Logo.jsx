import React from 'react';

export default function Logo() {
  return (
    <div className="logo-container">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <circle cx="14" cy="14" r="14" fill="#3bb75e" />
        {/* Three parallel white rounded bars tilted slightly to the right */}
        <rect
          x="7.5"
          y="7"
          width="3.2"
          height="14"
          rx="1.6"
          transform="rotate(15 7.5 7)"
          fill="white"
        />
        <rect
          x="12.5"
          y="7"
          width="3.2"
          height="14"
          rx="1.6"
          transform="rotate(15 12.5 7)"
          fill="white"
        />
        <rect
          x="17.5"
          y="7"
          width="3.2"
          height="14"
          rx="1.6"
          transform="rotate(15 17.5 7)"
          fill="white"
        />
      </svg>
      <span className="logo-text">DOLLAR PROMPT</span>
    </div>
  );
}
