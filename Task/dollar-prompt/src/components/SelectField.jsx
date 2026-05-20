import React from 'react';

// Options should be an array of objects: { value: string, label: string }
export default function SelectField({
  label,
  name,
  value,
  onChange,
  placeholder = 'Select an option',
  options = [],
  error,
  required = false,
  helperText,
  ...props
}) {
  return (
    <div className="form-group">
      <label className="form-label">
        {label}
        {required && <span aria-label="required" style={{ color: 'var(--color-error)', marginLeft: '2px' }}>*</span>}
      </label>
      <div className="input-wrapper">
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`form-input ${error ? 'has-error' : ''}`}
          required={required}
          {...props}
        >
          <option value="" disabled hidden>{placeholder}</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        {/* Chevron icon */}
        <svg
          className="select-chevron"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--color-text-muted)' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      {helperText && <div className="input-helper-text">{helperText}</div>}
      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
