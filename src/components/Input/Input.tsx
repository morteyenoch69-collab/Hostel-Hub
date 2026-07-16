import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  icon,
  id,
  className = '',
  ...props
}) => {
  const inputId = id || `input-${Math.random()}`;

  return (
    <div className="input-wrapper">
      {label && (
        <label htmlFor={inputId} className="input__label">
          {label}
        </label>
      )}
      <div className="input__container">
        {icon && <span className="input__icon">{icon}</span>}
        <input
          id={inputId}
          className={`input ${error ? 'input--error' : ''} ${icon ? 'input--with-icon' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <span className="input__error">{error}</span>}
      {helperText && <span className="input__helper">{helperText}</span>}
    </div>
  );
};

export default Input;