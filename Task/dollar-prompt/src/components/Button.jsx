import React from 'react';

export default function Button({ children, type = 'submit', onClick, className = '', ...props }) {
  return (
    <button type={type} onClick={onClick} className={`submit-btn ${className}`} {...props}>
      {children}
    </button>
  );
}
