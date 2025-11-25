import type { InputHTMLAttributes } from 'react';
import './PhoneInput.css';

interface PhoneInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  error?: string;
  countryCode?: string;
  flagSrc?: string;
}

export const PhoneInput = ({
  label,
  error,
  countryCode = '+234',
  flagSrc = '/assets/auth/nigeria-flag.png',
  ...props
}: PhoneInputProps) => {
  return (
    <div className="phone-input-wrapper">
      <label className="phone-input-label">{label}</label>
      <div
        className={`phone-input-container ${error ? 'phone-input-error' : ''}`}
      >
        <div className="phone-input-prefix">
          <img src={flagSrc} alt="Country flag" className="phone-flag" />
          <span className="phone-code">{countryCode}</span>
        </div>
        <div className="phone-divider"></div>
        <input className="phone-input-field" type="tel" {...props} />
      </div>
      {error && <span className="phone-input-error-text">{error}</span>}
    </div>
  );
};
